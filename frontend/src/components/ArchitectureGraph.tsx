import { useEffect, useState } from 'react';
import ReactFlow, {
    Node,
    Edge,
    Background,
    Controls,
    MarkerType,
    MiniMap,
    useNodesState,
    useEdgesState,
    BackgroundVariant
} from 'reactflow';
import 'reactflow/dist/style.css';
import { api } from '../services/api';
import { Loader2 } from 'lucide-react';
// @ts-ignore
import dagre from 'dagre';

const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

const nodeWidth = 220;
const nodeHeight = 70;

const getLayoutedElements = (nodes: Node[], edges: Edge[], direction = 'TB') => {
    const isHorizontal = direction === 'LR';
    dagreGraph.setGraph({ rankdir: direction, nodesep: 100, ranksep: 150 });

    nodes.forEach((node) => {
        dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
    });

    edges.forEach((edge) => {
        dagreGraph.setEdge(edge.source, edge.target);
    });

    dagre.layout(dagreGraph);

    nodes.forEach((node) => {
        const nodeWithPosition = dagreGraph.node(node.id);
        node.targetPosition = (isHorizontal ? 'left' : 'top') as any;
        node.sourcePosition = (isHorizontal ? 'right' : 'bottom') as any;

        // We are shifting the dagre node position (anchor=center center) to the top left
        // so it matches the React Flow node anchor point (top left).
        node.position = {
            x: nodeWithPosition.x - nodeWidth / 2,
            y: nodeWithPosition.y - nodeHeight / 2,
        };

        return node;
    });

    return { nodes, edges };
};

export default function ArchitectureGraph() {
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.getArchitecture().then(data => {
            const rawNodes: Node[] = data.nodes.map((n: any) => {
                const layer = n.type || 'Unknown';
                const labelText = n.label || n.id;

                return {
                    id: n.id,
                    position: { x: 0, y: 0 },
                    data: {
                        label: (
                            <div className="flex flex-col h-full justify-center">
                                <div className="font-semibold text-sm truncate w-full text-center text-[#e5e5e5]" title={labelText}>
                                    {labelText}
                                </div>
                                <div className="font-mono text-xs text-[#9ca3af] truncate w-full flex-1 text-center mt-1" title={n.id}>
                                    {n.id !== labelText ? n.id : layer}
                                </div>
                            </div>
                        )
                    },
                    style: {
                        background: '#181818',
                        color: '#e5e5e5',
                        border: '1px solid #2a2a2a',
                        borderRadius: '8px',
                        padding: '12px',
                        width: nodeWidth,
                        height: nodeHeight,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                    }
                };
            });

            const rawEdges: Edge[] = data.edges.map((e: any, i: number) => ({
                id: `e-${i}`,
                source: e.source,
                target: e.target,
                type: 'smoothstep',
                animated: false,
                style: { stroke: '#4e5b6b', strokeWidth: 1.5 },
                markerEnd: { type: MarkerType.ArrowClosed, color: '#4e5b6b' }
            }));

            const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
                rawNodes,
                rawEdges,
                'TB'
            );

            setNodes(layoutedNodes);
            setEdges(layoutedEdges);
            setLoading(false);
        }).catch(console.error);
    }, []);

    if (loading) return <div className="flex flex-1 h-full items-center justify-center bg-[#0a0a0a] w-full"><Loader2 className="w-8 h-8 animate-spin text-[#22c55e]" /></div>;

    if (!loading && nodes.length === 0) {
        return (
            <div className="flex flex-1 h-full items-center justify-center bg-[#0a0a0a] w-full flex-col gap-3">
                <h2 className="text-lg font-semibold text-[#e5e5e5]">No architecture data</h2>
                <p className="text-[#6b7280] text-sm">Upload a repository in the dashboard to generate the dependency graph.</p>
            </div>
        );
    }

    return (
        <div className="flex-1 w-full h-full relative bg-[#0a0a0a]">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                fitView
                fitViewOptions={{ padding: 0.2 }}
                minZoom={0.1}
                className="bg-[#0a0a0a]"
            >
                <Background variant={BackgroundVariant.Dots} color="#1f1f1f" gap={20} size={1} />
                <Controls className="bg-[#181818] border-[#2a2a2a] fill-[#9ca3af] mb-4 ml-4 rounded" />
                <MiniMap
                    nodeColor="#22c55e"
                    maskColor="rgba(10, 10, 10, 0.85)"
                    className="bg-[#121212] border border-[#2a2a2a] rounded overflow-hidden"
                />
            </ReactFlow>
        </div>
    );
}
