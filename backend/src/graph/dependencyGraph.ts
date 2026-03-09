import { Graph } from 'graphlib';
import { ModuleInfo, ArchitectureGraph, GraphNode, GraphEdge } from '@system-mapper/shared';

export class DependencyGraph {
    private graph: Graph;

    constructor() {
        this.graph = new Graph({ directed: true });
    }

    public buildGraph(modules: ModuleInfo[]): ArchitectureGraph {
        for (const module of modules) {
            this.graph.setNode(module.id, module);
        }

        for (const module of modules) {
            for (const imp of module.imports) {
                if (imp.startsWith('.')) {
                    const importName = imp.replace(/(\.tsx?|\.jsx?)/g, '').split('/').pop();
                    if (importName) {
                        const targetNode = modules.find(m => m.id.includes(importName));
                        if (targetNode) {
                            this.graph.setEdge(module.id, targetNode.id);
                        }
                    }
                }
            }
        }

        const nodes: GraphNode[] = this.graph.nodes().map(n => {
            const mod = this.graph.node(n) as ModuleInfo;
            return {
                id: n,
                label: mod.id.split('/').pop(),
                type: mod.layer || 'unknown'
            };
        });

        const edges: GraphEdge[] = this.graph.edges().map(e => ({
            source: e.v,
            target: e.w
        }));

        return { nodes, edges };
    }

    public getRawGraph(): Graph {
        return this.graph;
    }
}
