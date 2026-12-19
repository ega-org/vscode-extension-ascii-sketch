const assert = require('node:assert/strict');
const vscode = require('vscode');

exports.run = async function () {
    await vscode.commands.executeCommand('ascii-art.createCanvas');
    const document = vscode.window.activeTextEditor?.document;
    assert.ok(document?.isUntitled, 'Create Canvas should open an untitled editor');
    assert.equal(document.languageId, 'ascii-art');
    assert.deepEqual(document.getText().split(/\r?\n/), ['```', ...Array(20).fill(' '.repeat(80)), '```']);
    await vscode.commands.executeCommand('workbench.action.revertAndCloseActiveEditor');
};
