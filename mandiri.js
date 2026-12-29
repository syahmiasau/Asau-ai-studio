/* Menggantikan ciri Claude apabila aplikasi berjalan sendiri:
   simpan fail melalui pelayar, dan AI melalui kunci Gemini milik pengguna. */
(() => {
  if (window.claude?.use) return;
  const KEY = 'rancak-gemini-key', MODEL = 'gemini-3.5-flash';
  const read = () => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } };

  const dlg = document.createElement('dialog');
  dlg.style.cssText = 'max-width:440px;width:calc(100% - 32px);border:0;border-radius:16px;padding:22px;background:var(--bg);color:var(--ink)';
  dlg.innerHTML = `<form method="dialog"><h2>Tetapan AI</h2>
    <label>Kunci API Gemini<input id="gkey" type="password" autocomplete="off"></label>
    <p class="note" style="margin:10px 0 16px">Dapatkan kunci di <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" style="color:inherit">Google AI Studio</a>. Kunci disimpan dalam pelayar ini sahaja. Pada pelan percuma, Google boleh guna teks dan gambar yang dihantar untuk memperbaiki produknya.</p>
    <div class="row"><button value="save" class="main">Simpan</button><button value="clear">Buang kunci</button><button value="cancel">Tutup</button></div></form>`;
  document.body.append(dlg);
  const field = dlg.querySelector('#gkey');
  dlg.addEventListener('close', () => {
    try {
      if (dlg.returnValue === 'save' && field.value.trim()) localStorage.setItem(KEY, field.value.trim());
      if (dlg.returnValue === 'clear') localStorage.removeItem(KEY);
    } catch {}
    field.value = '';
  });
  const open = () => { dlg.returnValue = ''; dlg.showModal(); };
  const btn = Object.assign(document.createElement('button'), { textContent: 'Tetapan AI', type: 'button', onclick: open });
  const head = document.querySelector('.stick header');
  head.style.cssText = 'display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center;justify-content:space-between';
  head.append(btn);

  const base64 = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = no; r.readAsDataURL(b); });
  async function ask(prompt, { images = [], json = false } = {}) {
    const key = read();
    if (!key) { open(); throw { code: 'not_granted' }; }
    const parts = [{ text: prompt }];
    for (const b of images) parts.push({ inline_data: { mime_type: b.type, data: await base64(b) } });
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ contents: [{ role: 'user', parts }], ...(json && { generationConfig: { responseMimeType: 'application/json' } }) }),
    });
    if (res.status === 429) throw { code: 'rate_limited' };
    if (res.status === 401 || res.status === 403) { open(); throw { code: 'not_granted' }; }
    if (!res.ok) throw { code: 'failed' };
    const text = (await res.json()).candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
    if (!text) throw { code: 'empty' };
    return { text };
  }
  ask.json = async (prompt, opts) => JSON.parse((await ask(prompt, { ...opts, json: true })).text.replace(/^```(?:json)?|```$/g, ''));
  ask.limits = async () => ({ images: true });

  const downloads = {
    async save({ filename, data }) {
      const url = URL.createObjectURL(data instanceof Blob ? data : new Blob([data]));
      const a = Object.assign(document.createElement('a'), { href: url, download: filename });
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      return { status: 'saved' };
    },
  };
  window.claude = { use: async n => ({ sample: ask, downloads })[n] ?? null };
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
