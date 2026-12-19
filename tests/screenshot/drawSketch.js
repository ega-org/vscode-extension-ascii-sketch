// Runs inside the VS Code extension host: drives ASCII Sketch commands, then waits for the screenshot.
const fs = require('fs');
const vscode = require('vscode');

const TIMEOUT_MS = 120_000;

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function writeText(editor, line, character, text) {
    const ok = await editor.edit(edit => {
        edit.replace(new vscode.Range(line, character, line, character + text.length), text);
    });
    if (!ok) {
        throw new Error(`Failed to write "${text}"`);
    }
}

async function drawBox(editor, startLine, endLine, startChar, endChar) {
    // Mirrors a Shift+Alt+drag column selection: one selection per line.
    const selections = [];
    for (let line = startLine; line <= endLine; line++) {
        selections.push(new vscode.Selection(line, startChar, line, endChar));
    }
    editor.selections = selections;
    await vscode.commands.executeCommand('ascii-art.generateBox');
    const top = editor.document.lineAt(startLine).text.slice(startChar, endChar);
    if (top !== '+' + '-'.repeat(endChar - startChar - 2) + '+') {
        throw new Error(`ASCII Art: Generate Box did not draw the expected border: ${JSON.stringify(top)}`);
    }
}

async function run() {
    const extension = vscode.extensions.getExtension('akiega.vscode-extension-ascii-sketch');
    if (!extension) {
        throw new Error('ASCII Sketch extension was not loaded');
    }
    await extension.activate();
    for (const command of ['workbench.action.closeAuxiliaryBar', 'workbench.action.closePanel']) {
        await vscode.commands.executeCommand(command).then(undefined, () => undefined);
    }

    await vscode.commands.executeCommand('ascii-art.createCanvas');
    const editor = vscode.window.activeTextEditor;
    if (!editor || editor.document.languageId !== 'ascii-art') {
        throw new Error('ASCII Art: Create Canvas did not open an ascii-art editor');
    }

    await drawBox(editor, 2, 6, 4, 24);
    await writeText(editor, 4, 8, 'ASCII Sketch');
    await writeText(editor, 4, 24, '------------>');
    await drawBox(editor, 2, 6, 37, 57);
    await writeText(editor, 4, 43, 'VS Code');
    await drawBox(editor, 10, 16, 4, 57);
    await writeText(editor, 12, 8, 'Select a rectangle with Shift+Alt+drag,');
    await writeText(editor, 13, 8, 'then run "ASCII Art: Generate Box".');
    editor.selection = new vscode.Selection(18, 4, 18, 4);
    await vscode.commands.executeCommand('notifications.clearAll').then(undefined, () => undefined);

    fs.writeFileSync(process.env.ASCII_SCREENSHOT_READY_FILE, 'ready');
    const deadline = Date.now() + TIMEOUT_MS;
    while (!fs.existsSync(process.env.ASCII_SCREENSHOT_DONE_FILE)) {
        if (Date.now() > deadline) {
            throw new Error('Timed out waiting for the screenshot to be captured');
        }
        await sleep(200);
    }
}

module.exports = { run };
