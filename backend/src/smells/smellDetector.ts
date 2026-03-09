import { Graph } from 'graphlib';
import { Smell, ModuleInfo } from '@system-mapper/shared';
// @ts-ignore
import { alg } from 'graphlib';

export class SmellDetector {
    public detectSmells(graph: Graph, modules: ModuleInfo[]): Smell[] {
        const smells: Smell[] = [];

        // 1. Circular Dependencies
        const cycles = alg.findCycles(graph);
        for (const cycle of cycles) {
            if (cycle.length > 1) {
                smells.push({
                    type: 'Circular Dependency',
                    module: cycle.join(' -> '),
                    description: `Detected a circular dependency between: ${cycle.join(', ')}`
                });
            }
        }

        // 2. God Modules & Dead Modules
        for (const module of modules) {
            const inDegree = graph.inEdges(module.id)?.length || 0;
            const outDegree = graph.outEdges(module.id)?.length || 0;

            if (outDegree > 15 || inDegree > 15) {
                smells.push({
                    type: 'God Module',
                    module: module.id,
                    description: `Module has high coupling (${inDegree} incoming, ${outDegree} outgoing dependencies).`
                });
            }

            if (inDegree === 0 && outDegree > 0 &&
                !module.filePath.match(/index\.(ts|js|tsx|jsx)$/) &&
                !module.filePath.match(/server\.(ts|js)$/) &&
                !module.filePath.match(/App\.(tsx|jsx)$/)) {
                smells.push({
                    type: 'Dead Module (Potential)',
                    module: module.id,
                    description: `Module has zero incoming dependencies. It might be unused.`
                });
            }
        }

        return smells;
    }
}
