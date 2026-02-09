# Ignore Untitled Editors

Close Other Editors in Group without being blocked by untitled files.

## The Problem

When you run **"View: Close Other Editors in Group"** and you have untitled files open (e.g. `Untitled-1`), VS Code prompts you to save them first, which blocks the operation.

## The Solution

This extension provides a replacement command that closes all other editors in the group **except untitled files**, so you're never prompted.

## Setup

The extension registers a new command. To use it as a drop-in replacement, you need to remap the keybinding.

### macOS

The default keybinding for "Close Other Editors in Group" on macOS is `Alt+Cmd+T`.

Add this to your `keybindings.json` (open with **Cmd+Shift+P** > "Preferences: Open Keyboard Shortcuts (JSON)"):

```json
[
  {
    "key": "alt+cmd+t",
    "command": "vscode-ignore-untitled.closeOtherEditors"
  },
  {
    "key": "alt+cmd+t",
    "command": "-workbench.action.closeOtherEditors"
  }
]
```

### Linux / Windows

The default keybinding has not been tested on Linux/Windows. Check your own default by searching for "Close Other Editors in Group" in **Preferences: Open Keyboard Shortcuts**, then adapt the config above with your key.

## Usage

After setting up the keybinding, use it exactly as you would the built-in command. The only difference is that untitled files will be left open instead of triggering a save prompt.

You can also invoke it from the Command Palette:

**Cmd+Shift+P** > "View: Close Other Editors in Group (Ignore Untitled)"

## Inspiration

Inspired by [vscode-save-no-include-untitled](https://marketplace.visualstudio.com/items?itemName=wangkechun.vscode-save-no-include-untitled) by wangkechun, which solved the same problem for "Save All" by skipping untitled files. That extension is no longer needed since VS Code now natively supports saving all files without prompting for untitled ones. However, "Close Other Editors in Group" still doesn't have this behavior built in, which is the gap this extension fills.
