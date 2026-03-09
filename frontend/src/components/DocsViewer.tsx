import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { api } from '../services/api';
import { Loader2 } from 'lucide-react';

export default function DocsViewer() {
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.getDocs()
            .then(data => {
                setContent(data.docs);
                setLoading(false);
            })
            .catch(console.error);
    }, []);

    if (loading) return <div className="flex justify-center mt-12"><Loader2 className="w-8 h-8 animate-spin text-[#22c55e]" /></div>;

    return (
        <div className="max-w-4xl mx-auto bg-[#181818] p-8 rounded-md border border-[#2a2a2a]">
            <div className="prose prose-invert prose-emerald max-w-none text-[#e5e5e5] prose-headings:text-[#e5e5e5] prose-a:text-[#22c55e] prose-strong:text-[#e5e5e5] prose-code:text-[#e5e5e5] prose-pre:bg-[#121212] prose-pre:border prose-pre:border-[#2a2a2a]">
                <ReactMarkdown>{content}</ReactMarkdown>
            </div>
        </div>
    );
}
