const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('orders', {
  quote: (quantity) => ipcRenderer.invoke('order:quote', quantity),
});
