// Launches a real VS Code window with ASCII Sketch loaded so CI can capture PR screenshot evidence.
// Requires @vscode/test-electron, which the screenshot workflow installs without changing package.json.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { runTests } = require('@vscode/test-electron');

async function main() {
    const workspace = process.env.ASCII_SCREENSHOT_WORKSPACE;
    if (!workspace || !process.env.ASCII_SCREENSHOT_READY_FILE || !process.env.ASCII_SCREENSHOT_DONE_FILE) {
        throw new Error('ASCII_SCREENSHOT_WORKSPACE, ASCII_SCREENSHOT_READY_FILE and ASCII_SCREENSHOT_DONE_FILE are required');
    }
    const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ascii-sketch-screenshot-'));
    try {
        const userSettingsDir = path.join(userDataDir, 'User');
        fs.mkdirSync(userSettingsDir);
        fs.writeFileSync(path.join(userSettingsDir, 'settings.json'), JSON.stringify({
            'chat.disableAIFeatures': true,
            'window.title': 'ASCII Sketch demo',
            'workbench.startupEditor': 'none',
            'workbench.tips.enabled': false,
            'telemetry.telemetryLevel': 'off',
            'editor.minimap.enabled': false,
            'editor.fontSize': 15,
            'update.mode': 'none',
        }));
        await runTests({
            extensionDevelopmentPath: path.resolve(__dirname, '../..'),
            extensionTestsPath: path.resolve(__dirname, 'drawSketch.js'),
            version: process.env.VSCODE_VERSION || 'stable',
            launchArgs: [
                '--disable-extensions', '--user-data-dir', userDataDir,
                '--skip-welcome', '--skip-release-notes', '--disable-workspace-trust',
                workspace,
            ],
        });
    } finally {
        fs.rmSync(userDataDir, { recursive: true, force: true });
    }
}

main().catch(err => {
    console.error('Failed to capture the ASCII Sketch screenshot', err);
    process.exitCode = 1;
});
