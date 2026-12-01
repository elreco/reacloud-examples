const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('notes', {
  copy: formats => ipcRenderer.invoke('notes:copy', formats),
});
