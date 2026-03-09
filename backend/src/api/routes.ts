import { Router } from 'express';
import multer from 'multer';
import type { Request, Response } from 'express';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
import AdmZip from 'adm-zip';
import { RepoParser } from '../parser/repoParser';
import { DependencyGraph } from '../graph/dependencyGraph';
import { LayerDetector } from '../architecture/layerDetector';
import { SmellDetector } from '../smells/smellDetector';
import { SecurityAnalyzer } from '../security/securityAnalyzer';
import { GitAnalyzer } from '../evolution/gitAnalyzer';
import { DocGenerator } from '../documentation/docGenerator';
import { AnalysisResult } from '@system-mapper/shared';

const uploadDir = path.join(os.tmpdir(), 'systemmapper-uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const upload = multer({ dest: uploadDir });

export const apiRouter = Router();

let currentAnalysis: AnalysisResult | null = null;
let currentRepoDir: string | null = null;

apiRouter.post('/upload', upload.single('repo'), async (req: Request, res: Response) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const extractDir = fs.mkdtempSync(path.join(os.tmpdir(), 'systemmapper-repo-'));
        const zip = new AdmZip(req.file.path);
        zip.extractAllTo(extractDir, true);

        currentRepoDir = extractDir;

        await runAnalysis(currentRepoDir);

        return res.json({ message: 'Repository uploaded and analyzed successfully' });
    } catch (err: any) {
        return res.status(500).json({ error: err.message });
    }
});

apiRouter.post('/analyze', async (req: Request, res: Response) => {
    try {
        const { repoPath } = req.body;
        if (!repoPath) {
            if (currentRepoDir) {
                await runAnalysis(currentRepoDir);
                return res.json({ message: 'Analysis triggered' });
            } else {
                return res.status(400).json({ error: 'Repo path required' });
            }
        }

        currentRepoDir = repoPath;
        if (!currentRepoDir) {
            return res.status(400).json({ error: 'No repo directory configured' });
        }
        await runAnalysis(currentRepoDir);
        return res.json({ message: 'Analysis triggered' });
    } catch (err: any) {
        return res.status(500).json({ error: err.message });
    }
});

async function runAnalysis(repoPath: string) {
    const parser = new RepoParser();
    const graphBuilder = new DependencyGraph();
    const layerDetector = new LayerDetector();
    const smellDetector = new SmellDetector();
    const securityAnalyzer = new SecurityAnalyzer();

    let modules = await parser.parseRepository(repoPath);
    modules = layerDetector.assignLayers(modules);

    const graphData = graphBuilder.buildGraph(modules);
    const rawGraph = graphBuilder.getRawGraph();

    const smells = smellDetector.detectSmells(rawGraph, modules);
    const security = securityAnalyzer.analyzeSecurity(modules);

    currentAnalysis = {
        graph: graphData,
        modules: modules,
        smells: smells,
        security: security
    };
}

apiRouter.get('/architecture', (req: Request, res: Response) => {
    if (!currentAnalysis) return res.status(404).json({ error: 'No analysis found' });
    res.json(currentAnalysis.graph);
});

apiRouter.get('/docs', (req: Request, res: Response) => {
    if (!currentAnalysis) return res.status(404).json({ error: 'No analysis found' });
    const docsGen = new DocGenerator();
    const md = docsGen.generateDocs(currentAnalysis);
    res.json({ docs: md });
});

apiRouter.get('/issues', (req: Request, res: Response) => {
    if (!currentAnalysis) return res.status(404).json({ error: 'No analysis found' });
    res.json({ smells: currentAnalysis.smells });
});

apiRouter.get('/security', (req: Request, res: Response) => {
    if (!currentAnalysis) return res.status(404).json({ error: 'No analysis found' });
    res.json({ issues: currentAnalysis.security });
});

apiRouter.get('/evolution', async (req: Request, res: Response) => {
    if (!currentRepoDir) return res.status(400).json({ error: 'No repository analyzed yet' });
    const gitAnalyzer = new GitAnalyzer();
    const evolution = await gitAnalyzer.analyzeHistory(currentRepoDir);
    res.json({ evolution });
});
