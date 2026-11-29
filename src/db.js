const DB_NAME = 'mind-grooming-local';
const DB_VERSION = 1;
const STORES = ['tasks','goals','habits','habitLogs','documents','notes','flashcards','reviews','sessions','materials','searches','learningSessions'];

let dbPromise;
export function openDB(){
  if(dbPromise) return dbPromise;
  dbPromise = new Promise((resolve,reject)=>{
    if(!('indexedDB' in window)){reject(new Error('Este navegador não oferece IndexedDB.'));return;}
    const req = indexedDB.open(DB_NAME,DB_VERSION);
    req.onupgradeneeded = ()=>{
      const db=req.result;
      for(const name of STORES){if(!db.objectStoreNames.contains(name)) db.createObjectStore(name,{keyPath:'id'});}
    };
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error || new Error('Não foi possível abrir o armazenamento local.'));
  });
  return dbPromise;
}
export async function all(store){const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction(store,'readonly');const req=tx.objectStore(store).getAll();req.onsuccess=()=>resolve(req.result||[]);req.onerror=()=>reject(req.error);});}
export async function get(store,id){const db=await openDB();return new Promise((resolve,reject)=>{const req=db.transaction(store,'readonly').objectStore(store).get(id);req.onsuccess=()=>resolve(req.result||null);req.onerror=()=>reject(req.error);});}
export async function put(store,value){const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction(store,'readwrite');tx.objectStore(store).put(value);tx.oncomplete=()=>resolve(value);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error('Gravação cancelada.'));});}
export async function remove(store,id){const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction(store,'readwrite');tx.objectStore(store).delete(id);tx.oncomplete=()=>resolve(true);tx.onerror=()=>reject(tx.error);});}
export async function clear(store){const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction(store,'readwrite');tx.objectStore(store).clear();tx.oncomplete=()=>resolve(true);tx.onerror=()=>reject(tx.error);});}
export async function exportAll(){const result={format:'mind-grooming-backup',schemaVersion:1,createdAt:new Date().toISOString(),stores:{}};for(const name of STORES)result.stores[name]=await all(name);return result;}
export async function importAll(payload,{merge=true}={}){
  if(!payload||payload.format!=='mind-grooming-backup'||payload.schemaVersion!==1||!payload.stores)throw new Error('Este arquivo não parece ser um backup compatível do Mind Grooming.');
  const db=await openDB();
  for(const name of STORES){const rows=payload.stores[name];if(rows!==undefined&&!Array.isArray(rows))throw new Error(`Dados inválidos na coleção ${name}.`);}
  for(const name of STORES){const rows=payload.stores[name]||[];if(!merge)await clear(name);for(const row of rows){if(!row||typeof row.id!=='string')continue;await put(name,row);}}
  return true;
}
export const stores = STORES;
