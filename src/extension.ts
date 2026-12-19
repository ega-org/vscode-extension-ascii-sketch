import * as vscode from 'vscode';
import { createCanvas } from './commands/createCanvas';
import { generateBox } from './commands/generateBox';
import { alignBox } from './commands/alignBox';

const toggledEditors = new WeakSet<vscode.TextEditor>();

const toggleOvertype = 'editor.action.toggleOvertypeInsertMode';

export async function activate(context: vscode.ExtensionContext) {
    context.subscriptions.push(
        vscode.commands.registerCommand('ascii-art.createCanvas', createCanvas),
        vscode.commands.registerCommand('ascii-art.generateBox', generateBox),
        vscode.commands.registerCommand('ascii-art.alignBox', alignBox)
    );

    // Overtype is not available in all supported VS Code versions.
    if (!(await vscode.commands.getCommands()).includes(toggleOvertype)) {
        return;
    }

    context.subscriptions.push(
        vscode.window.onDidChangeActiveTextEditor(editor => {
            if (editor && editor.document.languageId === 'ascii-art') {
                if (!toggledEditors.has(editor)) {
                    vscode.commands.executeCommand(toggleOvertype);
                    toggledEditors.add(editor);
                }
            }
        })
    );
}

export function deactivate() { }
