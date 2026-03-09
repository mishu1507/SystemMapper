import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Loader2, ArrowRight } from 'lucide-react';

export default function DependencyExplorer() {
    const [graph, setGraph] = useState<any>(null);

    useEffect(() => {
        api.getArchitecture().then(setGraph).catch(console.error);
    }, []);

    if (!graph) return <div className="flex justify-center mt-12"><Loader2 className="w-8 h-8 animate-spin text-[#22c55e]" /></div>;

    return (
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6 h-full">
            <div className="flex-1 bg-[#181818] rounded-md p-4 border border-[#2a2a2a] overflow-auto flex flex-col">
                <div className="sticky top-0 bg-[#181818] pb-2 z-10">
                    <h3 className="text-sm font-semibold text-[#e5e5e5] p-3 bg-[#121212] rounded border border-[#2a2a2a]">All Modules ({graph.nodes.length})</h3>
                </div>
                <div className="space-y-2 mt-2">
                    {graph.nodes.map((n: any) => (
                        <div key={n.id} className="p-3 bg-[#121212] rounded flex justify-between items-center hover:bg-[#1f1f1f] transition-colors border border-transparent hover:border-[#2a2a2a]">
                            <span className="font-mono text-sm text-[#e5e5e5] truncate pr-4" title={n.id}>{n.id}</span>
                            <span className="text-xs bg-[#0a0a0a] px-2 py-1 rounded text-[#9ca3af] border border-[#2a2a2a] shrink-0">
                                {n.type}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex-1 bg-[#181818] rounded-md p-4 border border-[#2a2a2a] overflow-auto flex flex-col">
                <div className="sticky top-0 bg-[#181818] pb-2 z-10">
                    <h3 className="text-sm font-semibold text-[#e5e5e5] p-3 bg-[#121212] rounded border border-[#2a2a2a]">Dependencies ({graph.edges.length})</h3>
                </div>
                <div className="space-y-2 mt-2">
                    {graph.edges.map((e: any, i: number) => {
                        const source = graph.nodes.find((n: any) => n.id === e.source)?.label || e.source;
                        const target = graph.nodes.find((n: any) => n.id === e.target)?.label || e.target;

                        return (
                            <div key={i} className="p-3 bg-[#121212] rounded flex items-center justify-between text-sm font-mono border border-transparent hover:border-[#2a2a2a] hover:bg-[#1f1f1f] transition-colors">
                                <span className="text-[#9ca3af] truncate w-[40%] text-right" title={e.source}>{source}</span>
                                <ArrowRight className="w-4 h-4 text-[#22c55e] shrink-0 mx-2" />
                                <span className="text-[#e5e5e5] truncate w-[40%]" title={e.target}>{target}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
