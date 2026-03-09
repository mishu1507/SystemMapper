import Dashboard from './pages/Dashboard';

function App() {
    return (
        <div className="h-screen w-screen bg-[#0a0a0a] text-[#e5e5e5] font-sans flex flex-col overflow-hidden">
            <header className="border-b border-[#2a2a2a] bg-[#121212] px-6 py-4 flex items-center justify-between shrink-0">
                <h1 className="text-xl font-semibold flex items-center gap-3 text-[#e5e5e5]">
                    SystemMapper
                </h1>
                <div className="text-sm text-[#9ca3af] bg-[#181818] px-3 py-1 rounded-md border border-[#2a2a2a]">Developer Tools</div>
            </header>
            <main className="flex-1 overflow-hidden flex flex-col">
                <Dashboard />
            </main>
        </div>
    );
}

export default App;
