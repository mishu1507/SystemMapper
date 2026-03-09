import { ModuleInfo, SecurityIssue } from '@system-mapper/shared';

export class SecurityAnalyzer {
    public analyzeSecurity(modules: ModuleInfo[]): SecurityIssue[] {
        const issues: SecurityIssue[] = [];

        for (const mod of modules) {
            const p = mod.filePath.toLowerCase();

            if (p.includes('auth') || p.includes('login') || p.includes('passport') || p.includes('jwt')) {
                issues.push({
                    type: 'Authentication Flow',
                    module: mod.id,
                    severity: 'Info',
                    description: 'This module handles authentication or JWT tokens. Ensure correct signature verification and expiry.'
                });
            }

            if (p.includes('hash') || p.includes('crypto') || p.includes('bcrypt')) {
                issues.push({
                    type: 'Cryptography',
                    module: mod.id,
                    severity: 'Info',
                    description: 'Module handles hashing or cryptography.'
                });
            }

            const importsLower = mod.imports.map(i => i.toLowerCase());
            if (importsLower.some(i => i.includes('crypto-js') || i.includes('md5') || i.includes('sha1'))) {
                issues.push({
                    type: 'Weak Cryptography (Potential)',
                    module: mod.id,
                    severity: 'High',
                    description: 'Module might be importing weak cryptographic libraries (md5/sha1).'
                });
            }
        }

        return issues;
    }
}
