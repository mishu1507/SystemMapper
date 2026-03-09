# SystemMapper - Developer Intelligence Platform

SystemMapper is a production-grade developer intelligence platform that automatically analyzes a software repository to generate architecture diagrams, dependency graphs, system documentation, an API inventory, and architectural/security smell reports.

## Features
- **Architecture Visualization**: Interactive graph representing your application's module and layer architecture.
- **Dependency Graph**: Complete mapping of inter-module dependencies.
- **Automated Documentation**: Dynamically generated markdown summaries of your architecture and detected layers.
- **Architecture Smells**: Detects Circular Dependencies, God Modules, and Dead Modules.
- **Security Check**: Analyzes sensitive modules handling cryptography and authentication flows.
- **Git Evolution**: Views architectural changes over time across commits.

## Architecture & Tech Stack
- Frontend: React, Vite, TailwindCSS, React Flow
- Backend: Node.js, Express
- Engine: `ts-morph` for AST parsing, `graphlib` for graph analysis.

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Build the Application**
   ```bash
   npm run build
   ```

3. **Start the Application**
   For development mode (both frontend and backend concurrently):
   ```bash
   npm run dev
   ```

   For a production start:
   ```bash
   npm start
   ```

## Local Testing
You can test the analyzer by providing it the path to any local project, or using the built-in synthetic test repository by typing its absolute path:
`[Your_Root_Path]/SystemMapper 2.0/sample-repo`
