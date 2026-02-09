import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
  registerCloseOtherEditorsCommand(context);
}

export function deactivate() {}

function registerCloseOtherEditorsCommand(context: vscode.ExtensionContext) {
  const unregisterCloseOtherEditorsCommand = vscode.commands.registerCommand(
    'vscode-ignore-untitled.closeOtherEditors',
    async function closeOtherEditors() {
      const activeTab = vscode.window.tabGroups.activeTabGroup.activeTab;
      if (!activeTab) {
        return;
      }

      const tabsToClose = vscode.window.tabGroups.activeTabGroup.tabs
        .filter(isNotActiveTab)
        .filter(isTabTitled);

      if (!tabsToClose.length) {
        return;
      }

      await vscode.window.tabGroups.close(tabsToClose);
    }
  );

  context.subscriptions.push(unregisterCloseOtherEditorsCommand);
}

function isActiveTab(tab: vscode.Tab) {
  return tab === vscode.window.tabGroups.activeTabGroup.activeTab;
}
function isNotActiveTab(tab: vscode.Tab) {
  return !isActiveTab(tab);
}

function isTabUntitled(tab: vscode.Tab) {
  return (
    tab.input instanceof vscode.TabInputText &&
    tab.input.uri.scheme === 'untitled'
  );
}
function isTabTitled(tab: vscode.Tab) {
  return !isTabUntitled(tab);
}
