const { mkdir, mkdtemp, rm, writeFile } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const { join, resolve } = require('node:path');
const { runTests } = require('@vscode/test-electron');

async function main() {
    const profile = await mkdtemp(join(tmpdir(), 'ascii-sketch-test-'));
    try {
        const userDataDir = join(profile, 'user-data');
        const settingsDir = join(userDataDir, 'User');
        await mkdir(settingsDir, { recursive: true });
        await writeFile(join(settingsDir, 'settings.json'), JSON.stringify({
            'chat.disableAIFeatures': true,
            'telemetry.telemetryLevel': 'off'
        }));
        await runTests({
            version: process.env.VSCODE_VERSION || 'stable',
            extensionDevelopmentPath: resolve(__dirname, '..', '..'),
            extensionTestsPath: join(__dirname, 'canvas.cjs'),
            launchArgs: [
                '--user-data-dir', userDataDir,
                '--extensions-dir', join(profile, 'extensions'),
                '--disable-extensions',
                '--disable-workspace-trust',
                '--skip-welcome',
                '--skip-release-notes'
            ]
        });
    } finally {
        await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    }
}

main().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
