const fs = require('fs');
const vm = require('vm');

function check(file) {
  const html = fs.readFileSync(file, 'utf8');
  const report = { file, jsErrors: [], tagImbalance: [], notes: [] };

  // 1) Inline scripts syntax
  const scripts = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  scripts.forEach((src, i) => {
    try { new vm.Script(src, { filename: file + '#script' + i }); }
    catch (e) { report.jsErrors.push(`script#${i}: ${e.message}`); }
  });
  report.notes.push(`inline scripts: ${scripts.length}`);

  // 2) Tag balance outside scripts
  const noScript = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<!--[\s\S]*?-->/g, '');
  const voidEls = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
  const tags = [...noScript.matchAll(/<\/?([a-zA-Z][a-zA-Z0-9-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/g)];
  const counts = {};
  tags.forEach(m => {
    const name = m[1].toLowerCase();
    const closing = m[0][1] === '/';
    const selfClose = /\/>$/.test(m[0]);
    if (voidEls.has(name) || selfClose) return;
    counts[name] = counts[name] || { open: 0, close: 0 };
    closing ? counts[name].close++ : counts[name].open++;
  });
  for (const [name, c] of Object.entries(counts)) {
    if (c.open !== c.close) report.tagImbalance.push(`${name}: open=${c.open} close=${c.close}`);
  }

  // 3) Brace/paren sanity inside scripts already covered by vm.Script.

  // 4) Required selectors / ids quick presence
  const mustHave = file.endsWith('admin.html')
    ? ['id="pin-screen"','id="dish-modal"','id="kitchen-ticket-modal"','id="confirm-dialog"','id="toast-container"','id="admin-dishes-grid"','id="kitchen-list-new"','id="kitchen-list-preparing"','id="kitchen-list-ready"','id="kitchen-list-delivered"','class="kitchen-card','BroadcastChannel(\'taqueria_orders_sync\')','playKitchenBell','window.TaqueriaCloud','liquid-modal','glass','btn-p','btn-gold','in-fld','liquid-pill-active','admin-tab-btn','numpad-btn','quick-price-input','btn-toggle-availability','btn-edit-dish','btn-delete-dish','btn-delete-slide','fresh-order','header-capsule']
    : ['id="welcome-screen"','id="gsi-button-host"','BroadcastChannel(\'taqueria_orders_sync\')','window.TaqueriaCloud','#welcome-screen.hidden','pointer-events: none','header, main, footer { pointer-events: auto !important; }','@media (max-width: 767px), (pointer: coarse)','blur(12px)'];
  mustHave.forEach(tok => { if (!html.includes(tok)) report.jsErrors.push('MISSING TOKEN: ' + tok); });

  // 5) No leftover marker files content inside html
  if (html.includes('_admin_style.css')) report.jsErrors.push('leftover marker');

  console.log('==== ' + file + ' ====');
  console.log(JSON.stringify(report, null, 1));
}

check('C:/taqueria_proyecto3/admin.html');
check('C:/taqueria_proyecto3/index.html');
