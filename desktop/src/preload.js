const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  minimize: () => ipcRenderer.send('window-minimize'),
  maximize: () => ipcRenderer.send('window-maximize'),
  close: () => ipcRenderer.send('window-close'),
  navigate: (url) => ipcRenderer.send('navigate', url),
  openExternal: (url) => ipcRenderer.send('open-external', url),
  onWindowState: (callback) => ipcRenderer.on('window-state', (_, state) => callback(state)),
  onNavigate: (callback) => ipcRenderer.on('navigate', (_, url) => callback(url)),
});
