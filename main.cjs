const { app, BrowserWindow, ipcMain } = require('electron');
const { join } = require('node:path');
const { quoteOrder } = require('./quote.cjs');

ipcMain.handle('order:quote', (_event, quantity) => quoteOrder(quantity));

app.whenReady().then(() => {
  const window = new BrowserWindow({
    webPreferences: { preload: join(__dirname, 'preload.cjs') },
  });
  return window.loadFile('index.html');
});
