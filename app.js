const $ = (id) => document.getElementById(id);
for (let i = 0; i < 24; i++) {
  const dot = document.createElement('i');
  dot.className = 'dot';
  dot.style.cssText = `left:${Math.random() * 100}vw;top:${Math.random() * 100}vh;animation-delay:-${Math.random() * 6}s;background:${i % 3 ? '#54b6dc' : '#d946ef'}`;
  document.body.appendChild(dot);
}
function show(signedIn) {
  $('landing').hidden = signedIn;
  $('app').hidden = !signedIn;
  document.querySelectorAll('.pub').forEach((a) => a.hidden = signedIn);
  window.scrollTo(0, 0);
}
let items = [];
let key = '';
let editing = -1;
const fields = ['type', 'place', 'where', 'contact', 'nominee', 'relation'];

function store() {
  try { localStorage.setItem(key, JSON.stringify(items)); $('status').textContent = 'Saved in this browser.'; }
  catch { $('status').textContent = 'Could not save. Items will be lost when you close this page.'; }
}
function load() {
  try { items = JSON.parse(localStorage.getItem(key)) || []; }
  catch { items = []; }
}
function resetEditor() {
  editing = -1;
  $('item').reset();
  $('formTitle').textContent = 'Add an item';
  $('save').textContent = 'Add item';
  $('cancel').hidden = true;
}
function el(tag, text, cls) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
function render() {
  const gaps = items.filter((x) => x.type !== 'Loan' && !x.nominee).length;
  $('count').textContent = 'Your items (' + items.length + ')' + (gaps ? ', ' + gaps + ' without a nominee' : '');
  $('items').replaceChildren();
  if (!items.length) $('items').append(el('p', 'No items yet. Add your first one above.', 'small'));
  items.forEach((item, i) => {
    const row = el('div', '', 'row');
    const info = el('div');
    info.append(el('strong', item.type + ': ' + item.place),
      el('p', 'Paper: ' + (item.where || 'not noted')),
      el('p', 'Contact person: ' + (item.contact || 'not noted')));
    if (item.type !== 'Loan') {
      const who = item.nominee && item.nominee + (item.relation ? ' (' + item.relation + ')' : '');
      info.append(el('span', who ? 'Nominee: ' + who : 'No nominee noted', who ? 'ok' : 'gap'));
    }
    const acts = el('div', '', 'acts');
    const edit = el('button', 'Edit', 'quiet');
    edit.onclick = () => {
      editing = i;
      fields.forEach((f) => $(f).value = item[f] || '');
      $('formTitle').textContent = 'Edit item';
      $('save').textContent = 'Save changes';
      $('cancel').hidden = false;
      $('place').focus();
    };
    const del = el('button', 'Delete', 'quiet');
    del.onclick = () => {
      if (!confirm('Delete ' + item.place + '?')) return;
      items.splice(i, 1);
      resetEditor(); store(); render();
    };
    acts.append(edit, del);
    row.append(info, acts);
    $('items').append(row);
  });
}
$('item').addEventListener('submit', (e) => {
  e.preventDefault();
  const item = {};
  fields.forEach((f) => item[f] = $(f).value.trim());
  if (editing < 0) items.push(item); else items[editing] = item;
  resetEditor(); store(); render();
});
$('cancel').addEventListener('click', resetEditor);

$('form').addEventListener('submit', (e) => {
  e.preventDefault();
  $('welcome').textContent = 'Welcome, ' + $('name').value.trim();
  key = 'legacyVault:' + $('name').value.trim().toLowerCase();
  load(); resetEditor(); $('status').textContent = ''; render();
  show(true);
});
$('signout').addEventListener('click', () => { $('form').reset(); show(false); });
