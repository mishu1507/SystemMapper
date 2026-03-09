import React, { useState } from 'react';
import { api } from '../services/api';
import UploadRepo from '../components/UploadRepo';
import ArchitectureGraph from '../components/ArchitectureGraph';
import DocsViewer from '../components/DocsViewer';
import DependencyExplorer from '../components/DependencyExplorer';
import { Menu, FileText, Share2, ShieldAlert, Activity, AlertTriangle } from 'lucide-react';

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState('upload');
    const [analyzed, setAnalyzed] = useState(false);

    const tabs = [
        { id: 'upload', label: 'Upload/Analyze', icon: <Menu className="w-5 h-5 mr-2" /> },
        { id: 'architecture', label: 'Architecture Graph', icon: <Share2 className="w-5 h-5 mr-2" />, disabled: !analyzed },
        { id: 'docs', label: 'Documentation', icon: <FileText className="w-5 h-5 mr-2" />, disabled: !analyzed },
        { id: 'dependencies', label: 'Dependencies', icon: <Activity className="w-5 h-5 mr-2" />, disabled: !analyzed },
        { id: 'smells', label: 'Architecture Issues', icon: <AlertTriangle className="w-5 h-5 mr-2" />, disabled: !analyzed },
        { id: 'security', label: 'Security Analysis', icon: <ShieldAlert className="w-5 h-5 mr-2" />, disabled: !analyzed }
    ];

    return (
        <div className="flex h-full w-full overflow-hidden">
            <div className="w-64 bg-[#0f0f0f] border-r border-[#2a2a2a] p-4 shrink-0 flex flex-col gap-1">
                {tabs.map(t => (
                    <button
                        key={t.id}
                        disabled={t.disabled}
                        onClick={() => setActiveTab(t.id)}
                        className={`flex items-center px-3 py-2.5 rounded-md text-sm transition-colors ${activeTab === t.id
                            ? 'bg-[#1a1a1a] text-[#ffffff] font-medium'
                            : t.disabled
                                ? 'text-[#6b7280] cursor-not-allowed opacity-60'
                                : 'text-[#9ca3af] hover:bg-[#161616] hover:text-[#e5e5e5]'
                            }`}
                    >
                        <span className="mr-3">{t.icon}</span>
                        {t.label}
                    </button>
                ))}
            </div>
            <div className={`flex-1 flex flex-col relative ${activeTab === 'architecture' ? 'overflow-hidden p-0' : 'overflow-y-auto p-6'} bg-[#0a0a0a]`}>
                {activeTab === 'upload' && <UploadRepo onAnalyze={() => { setAnalyzed(true); setActiveTab('architecture'); }} />}
                {activeTab === 'architecture' && <ArchitectureGraph />}
                {activeTab === 'docs' && <DocsViewer />}
                {activeTab === 'dependencies' && <DependencyExplorer />}
                {activeTab === 'smells' && <SmellViewer />}
                {activeTab === 'security' && <SecurityViewer />}
            </div>
        </div>
    );
}

function SmellViewer() {
    const [smells, setSmells] = React.useState<any[]>([]);
    React.useEffect(() => {
        api.getIssues().then(data => setSmells(data.smells)).catch(console.error);
    }, []);

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-xl font-semibold mb-6 text-[#e5e5e5]">Architecture Smells</h2>
            <div className="grid gap-4">
                {smells.length === 0 ? <p className="text-[#6b7280]">No architecture smells detected. System is clean.</p> :
                    smells.map((s, i) => (
                        <div key={i} className="bg-[#181818] p-5 rounded-md border border-[#2a2a2a] transition-colors hover:border-[#6b7280]">
                            <h3 className="text-[#e5e5e5] font-medium mb-2">{s.type}</h3>
                            <p className="text-xs text-[#9ca3af] mb-3 font-mono bg-[#121212] py-1 px-2 border border-[#2a2a2a] inline-block rounded">{s.module}</p>
                            <p className="text-[#9ca3af] text-sm leading-relaxed">{s.description}</p>
                        </div>
                    ))}
            </div>
        </div>
    );
}

function SecurityViewer() {
    const [issues, setIssues] = React.useState<any[]>([]);
    React.useEffect(() => {
        api.getSecurity().then(data => setIssues(data.issues)).catch(console.error);
    }, []);

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-xl font-semibold mb-6 text-[#e5e5e5]">Security Architecture</h2>
            <div className="grid gap-4">
                {issues.length === 0 ? <p className="text-[#6b7280]">No specific security components or issues flagged.</p> :
                    issues.map((s, i) => (
                        <div key={i} className="bg-[#181818] p-5 rounded-md border border-[#2a2a2a] hover:border-[#6b7280] transition-colors">
                            <h3 className="text-[#e5e5e5] font-medium mb-2 flex items-center gap-2">
                                <ShieldAlert className="w-4 h-4 text-[#9ca3af]" />
                                {s.type} <span className="bg-[#121212] border border-[#2a2a2a] text-[#9ca3af] px-2 py-0.5 rounded text-xs ml-2 uppercase">{s.severity}</span>
                            </h3>
                            <p className="text-xs text-[#9ca3af] mb-3 font-mono bg-[#121212] py-1 px-2 border border-[#2a2a2a] inline-block rounded">{s.module}</p>
                            <p className="text-[#9ca3af] text-sm leading-relaxed">{s.description}</p>
                        </div>
                    ))}
            </div>
        </div>
    );
}
