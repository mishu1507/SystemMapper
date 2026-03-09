export interface GraphNode {
    id: string;
    label?: string;
    type?: string;
}

export interface GraphEdge {
    source: string;
    target: string;
}

export interface ArchitectureGraph {
    nodes: GraphNode[];
    edges: GraphEdge[];
}

export interface ModuleInfo {
    id: string;
    filePath: string;
    layer?: string;
    imports: string[];
    exports: string[];
    classes: string[];
    functions: string[];
    routes: RouteInfo[];
}

export interface RouteInfo {
    method: string;
    path: string;
}

export interface Smell {
    type: string;
    module: string;
    description: string;
}

export interface SecurityIssue {
    type: string;
    module: string;
    severity: string;
    description: string;
}

export interface AnalysisResult {
    graph: ArchitectureGraph;
    modules: ModuleInfo[];
    smells: Smell[];
    security: SecurityIssue[];
}
