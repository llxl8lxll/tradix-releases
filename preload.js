const { contextBridge, ipcRenderer } = require('electron');

const invoke=async(channel,...args)=>{
 try{return await ipcRenderer.invoke(channel,...args)}
 catch(e){window.dispatchEvent(new CustomEvent('tradix-ipc-error',{detail:channel}));throw e}
};
contextBridge.exposeInMainWorld('tmBridge', {
  quote:(name,symbol)=>invoke('market:quote',name,symbol),
  market: url=>invoke('market:read',url),
  flush: data => ipcRenderer.sendSync('db:flush',data),
  ready: () => ipcRenderer.send('app:ready'),
  isElectron: true,
  loadDb: () => invoke('db:load'),
  saveDb: (data) => invoke('db:save', data),
  getDbPath: () => invoke('db:path'),
  notify: (title, body) => invoke('app:notify', title, body),
  askGemini: (args) => invoke('ai:gemini', args),
  winMinimize: () => ipcRenderer.send('win:minimize'),
  winMaximize: () => ipcRenderer.send('win:maximize'),
  winClose: () => ipcRenderer.send('win:close'),
  setWindowTitle: (title) => ipcRenderer.send('win:set-title', String(title || '').slice(0, 32))
});
