import simpleGit, { SimpleGit } from 'simple-git';

export class GitAnalyzer {
    public async analyzeHistory(repoPath: string) {
        try {
            const git: SimpleGit = simpleGit(repoPath);
            const isRepo = await git.checkIsRepo();
            if (!isRepo) return [];

            const log = await git.log({ maxCount: 50 });
            return log.all.map(commit => ({
                hash: commit.hash,
                date: commit.date,
                message: commit.message,
                author: commit.author_name
            }));
        } catch (e) {
            console.error('Git analysis failed', e);
            return [];
        }
    }
}
