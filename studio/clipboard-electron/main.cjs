const { app, BrowserWindow, clipboard, ipcMain } = require('electron');
const path = require('node:path');

app.whenReady().then(() => {
  const window = new BrowserWindow({
    webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true },
  });
  ipcMain.handle('notes:copy', ({ sender }, { text, html }) => {
    if (sender !== window.webContents) return false;
    clipboard.write({ text, html });
    return true;
  });
  return window.loadFile(path.join(__dirname, 'index.html'));
});
