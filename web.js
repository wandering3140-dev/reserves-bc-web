/* Version web installable (iPad, iPhone, Android, PC) : hors ligne, enregistrement des fichiers. */
(function () {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});

  var MIME = { pdf: 'application/pdf', csv: 'text/csv', json: 'application/json' };
  var box = function (name, blob) {
    var old = document.getElementById('webSaved'); if (old) old.remove();
    var url = URL.createObjectURL(blob);
    var file = null;
    try { file = new File([blob], name, { type: blob.type }); } catch (e) {}
    var canShare = !!(file && navigator.canShare && navigator.canShare({ files: [file] }));
    var d = document.createElement('div');
    d.id = 'webSaved';
    d.style.cssText = 'position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:95;background:#14181c;color:#fff;border-radius:14px;padding:14px 16px;box-shadow:0 10px 30px #0006;font:16px Barlow,system-ui,sans-serif;width:min(560px,94vw)';
    var t = document.createElement('div');
    t.style.cssText = 'margin-bottom:10px';
    t.textContent = 'Fichier prêt : ' + name + (canShare ? ' — « Enregistrer » ouvre le menu de partage : choisis « Enregistrer dans Fichiers ».' : '');
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap';
    var btn = function (label, fn, main) {
      var b = document.createElement('button');
      b.textContent = label;
      b.style.cssText = 'min-height:44px;padding:0 16px;border-radius:10px;font-weight:700;border:1px solid ' + (main ? '#ffd400;background:#ffd400;color:#14181c' : '#3a4249;background:#252b31;color:#fff');
      b.onclick = fn;
      row.appendChild(b);
    };
    var close = function () { d.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 60000); };
    if (canShare) {
      btn('Enregistrer / envoyer', function () {
        navigator.share({ files: [file], title: name }).then(close).catch(function (e) { if (e && e.name === 'AbortError') return; download(); });
      }, true);
    }
    var download = function () {
      var a = document.createElement('a');
      a.href = url; a.download = name; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); a.remove();
      close();
    };
    btn('Télécharger', download, !canShare);
    btn('Ouvrir', function () { window.open(url, '_blank'); });
    btn('Fermer', close);
    d.appendChild(t); d.appendChild(row); document.body.appendChild(d);
  };

  if (!window.AndroidBridge && !window.claude) {
    var downloads = {
      save: async function (req) {
        var name = String(req.filename), ext = (name.split('.').pop() || '').toLowerCase();
        var data = req.data;
        var blob = data instanceof Blob ? data : new Blob([data], { type: MIME[ext] || 'application/octet-stream' });
        if (data instanceof Blob && !data.type) blob = new Blob([data], { type: MIME[ext] || 'application/octet-stream' });
        box(name, blob);
        return { status: 'saved' };
      }
    };
    window.claude = { use: function (n) { return Promise.resolve(n === 'downloads' ? downloads : null); } };
  }
})();
