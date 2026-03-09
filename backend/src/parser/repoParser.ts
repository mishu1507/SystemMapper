import { Project, SourceFile } from 'ts-morph';
import { ModuleInfo, RouteInfo } from '@system-mapper/shared';

export class RepoParser {
    private project: Project;

    constructor() {
        this.project = new Project({
            compilerOptions: {
                allowJs: true,
            }
        });
    }

    public async parseRepository(repoPath: string): Promise<ModuleInfo[]> {
        this.project.addSourceFilesAtPaths(`${repoPath}/**/*.{ts,tsx,js,jsx}`);

        const sourceFiles = this.project.getSourceFiles();
        const modules: ModuleInfo[] = [];

        for (const sourceFile of sourceFiles) {
            if (sourceFile.getFilePath().includes('node_modules')) continue;

            const moduleInfo = this.analyzeFile(sourceFile, repoPath);
            modules.push(moduleInfo);
        }

        return modules;
    }

    private analyzeFile(sourceFile: SourceFile, repoPath: string): ModuleInfo {
        const filePath = sourceFile.getFilePath().replace(repoPath.replace(/\\/g, '/'), '').replace(/^\//, '');
        const id = filePath;

        const imports = sourceFile.getImportDeclarations().map(imp => imp.getModuleSpecifierValue());
        const exports = sourceFile.getExportDeclarations().flatMap(exp => {
            const specifier = exp.getModuleSpecifierValue();
            return specifier ? [specifier] : [];
        });

        const classes = sourceFile.getClasses().map(c => c.getName() || 'Anonymous');
        const functions = sourceFile.getFunctions().map(f => f.getName() || 'Anonymous');

        const routes: RouteInfo[] = [];

        return {
            id,
            filePath,
            imports,
            exports,
            classes,
            functions,
            routes
        };
    }
}
