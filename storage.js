'use strict';
const fs = require('fs');
const path = require('path');
function valid(data) {
  return Array.isArray(data?.days) && data.days.every(d=>Array.isArray(d?.entries));
}
function load(file) {
  if (!fs.existsSync(file)) return null;
  const data = JSON.parse(fs.readFileSync(file,'utf8'));
  if (!valid(data)) throw Error('Некорректная структура базы');
  return data;
}
let pending = Promise.resolve();
function save(file,data,write = fs.promises.writeFile) {
  pending = pending.then(() => commit(file,data,write));
  return pending;
}
async function commit(file,data,write) {
  const tmp = file+'.tmp';
  try {
    if (!valid(data)) throw Error('Некорректная структура базы');
    await fs.promises.mkdir(path.dirname(file),{recursive:true});
    if (fs.existsSync(file)) {
      try { load(file); }
      catch { throw Error('База повреждена. Запись заблокирована, проверьте файл .bak'); }
      await fs.promises.copyFile(file,file+'.bak.tmp');
      await fs.promises.rename(file+'.bak.tmp',file+'.bak');
    }
    await write(tmp,JSON.stringify(data),'utf8');
    await fs.promises.rename(tmp,file);
    return {ok:true,path:file};
  } catch(e) { return {ok:false,error:e.message}; }
}
module.exports={load,save};
