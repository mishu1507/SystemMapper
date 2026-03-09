import React, { useState } from 'react';
import { api } from '../services/api';
import { UploadCloud, FolderOpen, Loader2 } from 'lucide-react';

export default function UploadRepo({ onAnalyze }: { onAnalyze: () => void }) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [localPath, setLocalPath] = useState('');

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files?.[0]) return;
        setLoading(true);
        setError('');
        try {
            await api.uploadRepo(e.target.files[0]);
            onAnalyze();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleLocalSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!localPath) return;
        setLoading(true);
        setError('');
        try {
            await api.analyzeLocal(localPath);
            onAnalyze();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto mt-16 space-y-8">
            <div className="bg-[#181818] border border-[#2a2a2a] rounded-xl p-12 text-center transition-colors hover:border-[#facc15] relative cursor-pointer">
                <input
                    type="file"
                    accept=".zip"
                    onChange={handleFileUpload}
                    disabled={loading}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed z-10"
                />
                <div className="flex flex-col items-center justify-center pointer-events-none relative z-0">
                    <div className="mb-6">
                        {loading ? <Loader2 className="w-10 h-10 text-[#facc15] animate-spin" /> : <UploadCloud className="w-10 h-10 text-[#6b7280]" />}
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-[#e5e5e5]">Upload Repository (.zip)</h3>
                    <p className="text-[#9ca3af] text-sm">Drag and drop or click to browse</p>
                </div>
            </div>

            <div className="flex items-center">
                <div className="flex-1 h-px bg-[#2a2a2a]"></div>
                <div className="mx-4 text-center text-[#6b7280] text-xs font-semibold uppercase tracking-widest">Or</div>
                <div className="flex-1 h-px bg-[#2a2a2a]"></div>
            </div>

            <form onSubmit={handleLocalSubmit} className="bg-[#181818] rounded-xl p-6 border border-[#2a2a2a] flex flex-col sm:flex-row items-end gap-5">
                <div className="flex-1 w-full">
                    <label className="text-sm font-medium text-[#9ca3af] mb-2 flex items-center gap-2">
                        <FolderOpen className="w-4 h-4 text-[#6b7280]" /> Local Repository Path (Absolute)
                    </label>
                    <input
                        type="text"
                        value={localPath}
                        onChange={e => setLocalPath(e.target.value)}
                        disabled={loading}
                        placeholder="e.g. d:\project\MyProject"
                        className="w-full bg-[#121212] border border-[#2a2a2a] rounded-md px-4 py-2.5 text-[#e5e5e5] text-sm focus:outline-none focus:border-[#facc15] transition-colors"
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading || !localPath}
                    className="bg-[#facc15] hover:bg-[#eab308] text-[#000000] px-6 py-2.5 rounded-md font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed h-[42px] flex items-center justify-center w-full sm:w-auto min-w-[120px]"
                >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Analyze'}
                </button>
            </form>

            {error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-lg animate-in fade-in slide-in-from-bottom-2">
                    {error}
                </div>
            )}
        </div>
    );
}
