import { AnalysisResult } from '@system-mapper/shared';

export class DocGenerator {
    public generateDocs(analysis: AnalysisResult): string {
        let md = '# System Architecture Documentation\n\n';

        md += '## Architecture Overview\n';

        const layers = [...new Set(analysis.modules.map(m => m.layer || 'Unknown'))];

        for (const layer of layers) {
            md += `\n### ${layer} Layer\n`;
            const layerModules = analysis.modules.filter(m => m.layer === layer);
            for (const m of layerModules) {
                md += `- **${m.id}**: Contains ${m.classes.length} classes and ${m.functions.length} functions.\n`;
            }
        }

        md += '\n## API Details\n';
        const allRoutes = analysis.modules.flatMap(m => m.routes || []);
        if (allRoutes.length > 0) {
            for (const route of allRoutes) {
                md += `- **[${route.method.toUpperCase()}]** ${route.path}\n`;
            }
        } else {
            md += 'No discrete API routes detected conventionally.\n';
        }

        md += '\n## Detected Issues\n';
        if (analysis.smells.length === 0) {
            md += 'No architectural smells detected.\n';
        } else {
            for (const smell of analysis.smells) {
                md += `- **${smell.type}**: ${smell.module} - ${smell.description}\n`;
            }
        }

        md += '\n## Security Considerations\n';
        if (analysis.security.length === 0) {
            md += 'No security implications automatically detected.\n';
        } else {
            for (const sec of analysis.security) {
                md += `- **${sec.severity}**: ${sec.module} (${sec.type}) - ${sec.description}\n`;
            }
        }

        return md;
    }
}
