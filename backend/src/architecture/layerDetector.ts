import { ModuleInfo } from '@system-mapper/shared';

export class LayerDetector {
    public assignLayers(modules: ModuleInfo[]): ModuleInfo[] {
        return modules.map(mod => {
            let layer = 'Unknown';

            const p = mod.filePath.toLowerCase();

            if (p.includes('components') || p.includes('pages') || p.includes('views') || p.endsWith('.tsx') || p.endsWith('.jsx')) layer = 'Frontend';
            else if (p.includes('routes') || p.includes('api') || p.includes('controllers')) layer = 'API';
            else if (p.includes('services') || p.includes('business')) layer = 'Services';
            else if (p.includes('models') || p.includes('database') || p.includes('repositories') || p.includes('schema')) layer = 'Database';
            else if (p.includes('utils') || p.includes('shared') || p.includes('helpers')) layer = 'Shared';

            return { ...mod, layer };
        });
    }
}
