/* Storage layer. The app talks to one small interface: collection().onSnapshot(), doc().set/update/delete, files.
   - Inside Claude it uses the hosted database, file storage and Claude itself.
   - Anywhere else (GitHub Pages, a local file) it uses IndexedDB, so data stays in the visitor's browser. */
window.openStore = async function () {
  if (window.claude?.use) {
    const use = n => window.claude.use(n).catch(() => null);
    return { local: false, db: await use('db'), files: use('assets'), ai: use('sample'), urlOf: id => '/_blob/' + encodeURIComponent(id) };
  }
  const idb = await new Promise((ok, no) => {
    const r = indexedDB.open('prepspace', 1);
    r.onupgradeneeded = () => { r.result.createObjectStore('docs'); r.result.createObjectStore('files'); };
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
  });
  const run = (store, mode, fn) => new Promise((ok, no) => {
    const tx = idb.transaction(store, mode), req = fn(tx.objectStore(store));
    tx.oncomplete = () => ok(req.result); tx.onerror = tx.onabort = () => no(tx.error);
  });
  const subs = [], urls = new Map();
  const emit = async c => {
    const range = IDBKeyRange.bound(c + '/', c + '0', false, true);
    const [keys, vals] = await Promise.all([run('docs', 'readonly', s => s.getAllKeys(range)), run('docs', 'readonly', s => s.getAll(range))]);
    const docs = keys.map((k, i) => ({ id: k.slice(c.length + 1), data: () => vals[i] }));
    subs.filter(s => s.c === c).forEach(s => s.f({ docs }));
  };
  const put = async (path, v) => { await run('docs', 'readwrite', s => s.put(v, path)); await emit(path.split('/')[0]); };
  const db = {
    collection: c => ({ onSnapshot: (f, fail) => { subs.push({ c, f }); emit(c).catch(fail); } }),
    doc: path => ({
      set: v => put(path, v),
      update: async v => put(path, { ...await run('docs', 'readonly', s => s.get(path)), ...v }),
      delete: async () => { await run('docs', 'readwrite', s => s.delete(path)); await emit(path.split('/')[0]); }
    })
  };
  const link = (id, blob) => urls.set(id, URL.createObjectURL(blob));
  const [ids, blobs] = await Promise.all([run('files', 'readonly', s => s.getAllKeys()), run('files', 'readonly', s => s.getAll())]);
  ids.forEach((id, i) => link(id, blobs[i]));
  const files = {
    async upload(file, { type }) {
      const id = crypto.randomUUID(), blob = new Blob([file], { type });
      await run('files', 'readwrite', s => s.put(blob, id)); link(id, blob);
      return { id, contentType: type, sizeBytes: file.size };
    },
    async delete(id) { await run('files', 'readwrite', s => s.delete(id)); URL.revokeObjectURL(urls.get(id)); urls.delete(id); }
  };
  return { local: true, db, files: Promise.resolve(files), ai: Promise.resolve(null), urlOf: id => urls.get(id) || '' };
};
