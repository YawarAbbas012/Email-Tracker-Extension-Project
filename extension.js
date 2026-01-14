const vscode = require('vscode');

function activate(context) {
  let disposable = vscode.commands.registerCommand('emailTracking.sayHello', function () {
    vscode.window.showInformationMessage('Hello from Email Tracking Extension!');
  });

  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = { activate, deactivate };
