// @ts-ignore
import { AnalysisResult } from '@system-mapper/shared';

const API_BASE = 'http://localhost:3001/api';

export const api = {
    uploadRepo: async (file: File): Promise<{ message: string }> => {
        const formData = new FormData();
        formData.append('repo', file);
        const res = await fetch(`${API_BASE}/upload`, {
            method: 'POST',
            body: formData
        });
        if (!res.ok) throw new Error(await res.text());
        return res.json();
    },

    analyzeLocal: async (repoPath: string): Promise<{ message: string }> => {
        const res = await fetch(`${API_BASE}/analyze`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ repoPath })
        });
        if (!res.ok) throw new Error(await res.text());
        return res.json();
    },

    getArchitecture: async () => {
        const res = await fetch(`${API_BASE}/architecture`);
        if (!res.ok) throw new Error(await res.text());
        return res.json();
    },

    getDocs: async () => {
        const res = await fetch(`${API_BASE}/docs`);
        if (!res.ok) throw new Error(await res.text());
        return res.json();
    },

    getIssues: async () => {
        const res = await fetch(`${API_BASE}/issues`);
        if (!res.ok) throw new Error(await res.text());
        return res.json();
    },

    getSecurity: async () => {
        const res = await fetch(`${API_BASE}/security`);
        if (!res.ok) throw new Error(await res.text());
        return res.json();
    },

    getEvolution: async () => {
        const res = await fetch(`${API_BASE}/evolution`);
        if (!res.ok) throw new Error(await res.text());
        return res.json();
    }
};
