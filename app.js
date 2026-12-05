/* ================= i-Dayn Shield X — Penjejak BNPL =================
   Vanilla JS PWA. Data disimpan dalam localStorage peranti.
=============================================================== */
(() => {
'use strict';

/* ---------- icons (lucide-style) ---------- */
const P = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  wallet: '<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5"/><path d="M16 14h.01"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  // tabung: balang simpanan dengan syiling
  tabung: '<rect x="7" y="2" width="10" height="3" rx="1"/><path d="M8.5 5v1.2c0 .7-.4 1.3-1 1.9C6.6 9 6 10 6 11.2V19a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-7.8c0-1.2-.6-2.2-1.5-3.1-.6-.6-1-1.2-1-1.9V5"/><circle cx="12" cy="15.5" r="2.6"/><path d="M12 14.4v2.2"/>',
  gear: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  shieldAlert: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4M12 16h.01"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  arrowR: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  arrowUR: '<path d="M7 17 17 7M7 7h10v10"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
  spark: '<path d="M9.94 14.5 8.5 20l-1.44-5.5L1.5 13l5.56-1.5L8.5 6l1.44 5.5L15.5 13z"/><path d="M19 3v4M17 5h4"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  phone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18M7 6h1v4M16.71 13.88l.7.71-2.82 2.82"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',
  trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
};
const ico = (n, s = 22, w = 1.9) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const uid = () => Math.random().toString(36).slice(2, 9);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const BULAN = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
const BLN = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
const rm = (n) => 'RM ' + (Math.round(n * 100) / 100).toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const parseD = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const isoD = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addMonths = (d, n) => { const r = new Date(d); const day = r.getDate(); r.setDate(1); r.setMonth(r.getMonth() + n); r.setDate(Math.min(day, new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate())); return r; };
const addDays = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };
const daysBetween = (a, b) => Math.round((b - a) / 86400000);
const fmtD = (d) => `${d.getDate()} ${BLN[d.getMonth()]} ${d.getFullYear()}`;
const fmtShort = (d) => `${d.getDate()} ${BLN[d.getMonth()]}`;

/* ---------- providers ---------- */
const DEFAULT_PROVIDERS = [
  { id: 'tiktok', name: 'TikTok PayLater', short: 'Tk', color: '#111111', builtin: true },
  { id: 'shopee', name: 'SPayLater (Shopee)', short: 'S', color: '#ee4d2d', builtin: true },
  { id: 'atome', name: 'Atome', short: 'A', color: '#b5c912', builtin: true },
  { id: 'grab', name: 'Grab PayLater', short: 'G', color: '#00b14f', builtin: true },
];
// Cadangan aplikasi BNPL lain di Malaysia (boleh tambah sendiri juga)
const SUGGESTED = [
  ['Lazada PayLater', '#1a2dc9'], ['ShopBack PayLater', '#e2252b'], ['Boost PayFlex', '#ea1c2c'],
  ['Split', '#6f3cf5'], ['Rely', '#ff7a00'], ['MobyPay', '#0b8bd6'], ['Touch ’n Go PayLater', '#1b5cd6'], ['Kredit Kedai / Lain-lain', '#5b6b64'],
];
const SWATCHES = ['#111111', '#ee4d2d', '#b5c912', '#00b14f', '#1a2dc9', '#e2252b', '#6f3cf5', '#ff7a00', '#0b8bd6', '#d63384', '#0f4d3a', '#5b6b64'];
const shortOf = (name) => { const w = name.replace(/[()]/g, '').split(/\s+/).filter(Boolean); return (w.length > 1 ? w[0][0] + w[1][0] : name.slice(0, 2)).toUpperCase().replace(/^(.)(.)$/, (m, a, b) => a + b.toLowerCase()); };
const textOn = (hex) => { const h = hex.replace('#', ''); const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16)); return (r * 299 + g * 587 + b * 114) / 1000 > 165 ? '#12231c' : '#fff'; };

/* ---------- state ---------- */
const KEY = 'idayn:v1';
function seed() {
  const t = today();
  const plan = (providerId, item, total, months, paid, nextDueInDays) => {
    const next = addDays(t, nextDueInDays);
    return { id: uid(), providerId, item, total, months, paid, start: isoD(addMonths(next, -paid)), created: Date.now() };
  };
  return {
    v: 1,
    profile: { name: '', income: 3500 },
    providers: DEFAULT_PROVIDERS.map((p) => ({ ...p })),
    plans: [
      plan('shopee', 'Air fryer 5.5L', 359.70, 3, 1, 1),
      plan('tiktok', 'Kasut sukan & stoking', 239.60, 4, 2, 4),
      plan('atome', 'Telefon pintar baharu', 1199.40, 6, 2, 12),
      plan('grab', 'GrabFood & perjalanan', 86.50, 1, 0, 9),
    ],
    savings: { goal: 1500, items: [{ id: uid(), amt: 150, note: 'Simpanan awal', date: isoD(addDays(t, -20)) }, { id: uid(), amt: 80, note: 'Baki gaji', date: isoD(addDays(t, -6)) }] },
    settings: { notify: false, lastNotified: '' },
  };
}
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch { S = seed(); }
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
save();

const prov = (id) => S.providers.find((p) => p.id === id) || { id, name: 'Tidak diketahui', short: '?', color: '#888' };

/* ---------- plan maths ---------- */
const inst = (p) => p.total / p.months;
const dueOf = (p, i) => addMonths(parseD(p.start), i);
const isDone = (p) => p.paid >= p.months;
const nextDue = (p) => (isDone(p) ? null : dueOf(p, p.paid));
const remaining = (p) => inst(p) * (p.months - p.paid);
const active = () => S.plans.filter((p) => !isDone(p));

function monthDue(ref) {
  // ansuran yang jatuh tempoh dalam bulan rujukan (dibayar atau belum)
  let sum = 0, n = 0;
  for (const p of S.plans) for (let i = 0; i < p.months; i++) {
    const d = dueOf(p, i);
    if (d.getFullYear() === ref.getFullYear() && d.getMonth() === ref.getMonth()) { sum += inst(p); n++; }
  }
  return { sum, n };
}
// semua ansuran belum dibayar yang tarikhnya sudah lepas
function arrears(beforeDate = today()) {
  const out = [];
  for (const p of active()) for (let i = p.paid; i < p.months; i++) { const d = dueOf(p, i); if (d < beforeDate) out.push({ p, i, d }); }
  return out;
}
function monthCommit(t = today()) {
  const firstOfMonth = new Date(t.getFullYear(), t.getMonth(), 1);
  const cur = monthDue(t);
  const carried = arrears(firstOfMonth).reduce((a, x) => a + inst(x.p), 0); // tunggakan dari bulan lepas
  if (cur.sum + carried > 0 || !active().length) return { sum: cur.sum + carried, carried, ref: t, n: cur.n, ahead: false };
  // tiada bayaran bulan ini: tunjuk bulan seterusnya yang ada bayaran
  for (let k = 1; k <= 24; k++) { const r = addMonths(firstOfMonth, k), m = monthDue(r); if (m.sum > 0) return { sum: m.sum, carried: 0, ref: r, n: m.n, ahead: true }; }
  return { sum: 0, carried: 0, ref: t, n: 0, ahead: false };
}
function nextPayment() {
  const t = today();
  return active().map((p) => ({ p, d: nextDue(p) })).filter((x) => x.d >= t).sort((a, b) => a.d - b.d)[0] || null;
}
function monthlyLoad() { return active().reduce((a, p) => a + inst(p), 0); }
function upcoming(days) {
  const t = today(), end = addDays(t, days);
  return active().map((p) => ({ p, d: nextDue(p) })).filter((x) => x.d >= t && x.d <= end).sort((a, b) => a.d - b.d);
}
function overdue() {
  const t = today();
  return active().map((p) => ({ p, d: nextDue(p) })).filter((x) => x.d < t).sort((a, b) => a.d - b.d);
}
function health() {
  const inc = Number(S.profile.income) || 0;
  const load = monthlyLoad();
  const pct = inc > 0 ? (load / inc) * 100 : 0;
  if (!inc) return { pct: 0, key: 'none', title: 'Tetapkan pendapatan', color: 'var(--muted)', bg: 'rgba(18,35,28,.06)', msg: 'Masukkan pendapatan bulanan di Tetapan untuk kiraan.' };
  if (pct < 20) return { pct, key: 'ok', title: 'Dalam kawalan', color: 'var(--green-3)', bg: 'var(--mint)', msg: 'Komitmen di bawah 20%. Kekalkan langkah baik ini.' };
  if (pct < 35) return { pct, key: 'warn', title: 'Berhati-hati', color: 'var(--amber)', bg: 'var(--amber-bg)', msg: 'Elakkan BNPL baharu sehingga ansuran semasa selesai.' };
  if (pct < 50) return { pct, key: 'bad', title: 'Berisiko', color: 'var(--red)', bg: 'var(--red-bg)', msg: 'Komitmen tinggi. Utamakan menyelesaikan pelan sedia ada.' };
  return { pct, key: 'bad', title: 'Kritikal', color: 'var(--red)', bg: 'var(--red-bg)', msg: 'Lebih separuh pendapatan untuk BNPL. Dapatkan nasihat AKPK.' };
}
function freeDate() {
  const a = active(); if (!a.length) return null;
  return a.map((p) => dueOf(p, p.months - 1)).sort((x, y) => y - x)[0];
}
function alertsList() {
  const out = [];
  overdue().forEach(({ p, d }) => {
    const n = arrears().filter((x) => x.p === p).length;
    out.push({ lvl: 'bad', p, d, title: `Tertunggak: ${prov(p.providerId).name}`, text: n > 1
      ? `${p.item} — ${n} ansuran belum dibayar (${rm(inst(p) * n)}). Paling lama ${fmtD(d)}, ${daysBetween(d, today())} hari lalu.`
      : `${p.item} — ${rm(inst(p))} sepatutnya dibayar ${fmtD(d)} (${daysBetween(d, today())} hari lalu).` });
  });
  upcoming(7).forEach(({ p, d }) => {
    const n = daysBetween(today(), d);
    out.push({ lvl: n <= 2 ? 'warn' : 'ok', p, d, title: n === 0 ? `Hari ini: ${prov(p.providerId).name}` : n === 1 ? `Esok: ${prov(p.providerId).name}` : `Dalam ${n} hari: ${prov(p.providerId).name}`, text: `${p.item} — ansuran ${p.paid + 1}/${p.months}, ${rm(inst(p))} pada ${fmtD(d)}.` });
  });
  return out;
}
const urgentCount = () => overdue().length + upcoming(2).length;

/* ---------- routing ---------- */
const ROUTES = [
  { id: 'utama', label: 'Utama', icon: 'grid', render: viewHome },
  { id: 'komitmen', label: 'Komitmen', icon: 'wallet', render: viewPlans },
  { id: 'amaran', label: 'Amaran', icon: 'bell', render: viewAlerts },
  { id: 'tabung', label: 'Tabung', icon: 'tabung', render: viewSavings },
  { id: 'tetapan', label: 'Tetapan', icon: 'gear', render: viewSettings },
];
let filterProv = 'all';
const route = () => { const h = location.hash.replace(/^#\/?/, ''); const [id, q] = h.split('?'); return { r: ROUTES.find((x) => x.id === id) || ROUTES[0], q: new URLSearchParams(q || '') }; };

function renderDock() {
  const { r } = route(); const c = urgentCount();
  $('#dock').innerHTML = ROUTES.map((x) => `
    <a class="dock-item ${x.id === r.id ? 'active' : ''}" href="#/${x.id}" aria-label="${x.label}" ${x.id === r.id ? 'aria-current="page"' : ''}>
      ${ico(x.icon, 22)}
      <span class="lbl"><span>${x.label}</span></span>
      ${x.id === 'amaran' && c ? `<span class="count">${c}</span>` : ''}
    </a>`).join('');
}

let firstPaint = true;
function render() {
  const { r, q } = route();
  const v = $('#view');
  const paint = () => {
    v.classList.remove('leaving');
    v.innerHTML = r.render();
    $$('.reveal', v).forEach((el, i) => el.style.setProperty('--i', i));
    afterPaint(v);
    renderDock();
    if (q.get('add') === '1') { history.replaceState(null, '', '#/' + r.id); openPlanSheet(); }
  };
  if (firstPaint) { firstPaint = false; paint(); return; }
  v.classList.add('leaving');
  setTimeout(() => { paint(); window.scrollTo({ top: 0 }); }, 170);
}
function refresh() { // re-render current view without exit animation
  const v = $('#view'); v.innerHTML = route().r.render(); $$('.reveal', v).forEach((el) => { el.style.animation = 'none'; el.style.opacity = 1; el.style.transform = 'none'; }); afterPaint(v, true); renderDock();
}

function afterPaint(v, instant) {
  // count-up numbers
  $$('[data-count]', v).forEach((el) => {
    const to = Number(el.dataset.count), pre = el.dataset.pre ?? 'RM ';
    const fmt = (n) => pre + n.toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (instant || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = fmt(to); return; }
    const t0 = performance.now(), dur = 1100;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - k, 4); el.textContent = fmt(to * e); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
  requestAnimationFrame(() => requestAnimationFrame(() => {
    $$('[data-w]', v).forEach((el) => (el.style.width = el.dataset.w + '%'));
    $$('[data-left]', v).forEach((el) => (el.style.left = el.dataset.left + '%'));
    $$('[data-dash]', v).forEach((el) => (el.style.strokeDashoffset = el.dataset.dash));
  }));
}

/* ---------- shared fragments ---------- */
const provBadge = (p, s = 42) => `<span class="prov-badge" style="background:${p.color};color:${textOn(p.color)};width:${s}px;height:${s}px;font-size:${s * .34}px">${esc(p.short)}</span>`;
function planRow(p, i = 0) {
  const pr = prov(p.providerId), nd = nextDue(p), t = today();
  let pill;
  if (isDone(p)) pill = '<span class="pill done">Selesai</span>';
  else if (nd < t) pill = `<span class="pill bad">Tertunggak</span>`;
  else { const n = daysBetween(t, nd); pill = `<span class="pill ${n <= 2 ? 'warn' : 'ok'}">${n === 0 ? 'Hari ini' : n === 1 ? 'Esok' : fmtShort(nd)}</span>`; }
  const pct = (p.paid / p.months) * 100;
  return `<button class="plan card reveal" data-plan="${p.id}" style="--i:${i}">
    ${provBadge(pr)}
    <div class="plan-main">
      <div class="plan-title">${esc(p.item)}</div>
      <div class="plan-sub">${esc(pr.name)} · ${p.paid}/${p.months} ansuran</div>
      <div class="progress"><i data-w="${pct}" style="background:${pr.color === '#111111' ? '#2f8f6b' : pr.color}"></i></div>
    </div>
    <div class="plan-amt"><b class="tnum">${rm(inst(p))}</b>${pill}</div>
  </button>`;
}
const emptyBox = (title, text, btn = true) => `<div class="card empty reveal"><div class="ill">${ico('wallet', 34)}</div><h3 style="margin:0 0 6px">${title}</h3><p class="muted sm" style="margin:0 0 16px">${text}</p>${btn ? `<button class="btn primary" data-act="add">${ico('plus', 18)} Tambah komitmen</button>` : ''}</div>`;

/* ---------- views ---------- */
function viewHome() {
  const t = today(), mc = monthCommit(t), h = health(), up = upcoming(7), od = overdue(), arr = arrears();
  const arrSum = arr.reduce((a, x) => a + inst(x.p), 0);
  const upSum = up.reduce((a, x) => a + inst(x.p), 0) + arrSum;
  const np = nextPayment();
  const showNext = upSum === 0 && np; // tiada apa dalam 7 hari: tunjuk bayaran seterusnya
  const end7 = addDays(t, 7);
  const range = t.getMonth() === end7.getMonth() ? `${t.getDate()}–${end7.getDate()} ${BLN[t.getMonth()]} ${t.getFullYear()}` : `${fmtShort(t)} – ${fmtShort(end7)}`;
  const nAct = active().length;
  const pinLeft = Math.min(100, (h.pct / 50) * 100);
  const byProv = S.providers.map((pr) => ({ pr, plans: active().filter((p) => p.providerId === pr.id) })).filter((x) => x.plans.length);
  const fd = freeDate();
  return `
    <h1 class="hero reveal">Kewangan lebih tenang, bermula di sini.</h1>
    <p class="lede reveal">Pantau komitmen anda. Beri ruang untuk masa depan.</p>

    <a class="hero-card reveal" href="#/komitmen" style="display:block;text-decoration:none">
      <svg class="watermark" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${P.shield}</svg>
      <div class="hero-top"><span>${mc.ahead ? `Komitmen ${BULAN[mc.ref.getMonth()]}` : 'Komitmen bulan ini'}</span>${ico('wallet', 20)}</div>
      <div class="hero-amt tnum" data-count="${mc.sum.toFixed(2)}">${rm(mc.sum)}</div>
      <div class="hero-meta">${mc.ahead ? `Tiada bayaran ${BULAN[t.getMonth()]}` : `${BULAN[t.getMonth()]} ${t.getFullYear()}`}<i>·</i>${nAct} komitmen aktif</div>
      ${mc.carried > 0 ? `<div class="hero-meta" style="margin-top:6px;color:#ffc9c2">Termasuk tunggakan ${rm(mc.carried)}</div>` : ''}
      <div class="hero-foot"><span>${ico('shield', 18)} Lebih sedar, lebih terkawal.</span>${ico('arrowUR', 20)}</div>
    </a>

    <div class="grid2">
      <div class="card reveal">
        <div class="mini-head"><span>Kesihatan kewangan</span><button data-act="healthInfo" aria-label="Apa ini?">${ico('help', 20)}</button></div>
        <div class="badge-ico" style="background:${h.bg};color:${h.color}">${ico(h.key === 'ok' || h.key === 'none' ? 'shield' : 'shieldAlert', 26)}</div>
        <div class="status-title">${h.title}</div>
        <div class="xs muted" style="margin-top:4px">${h.pct.toFixed(1)}% daripada pendapatan</div>
        <div class="meter"><span></span><span></span><span></span><i class="pin" data-left="${pinLeft}"></i></div>
        <div class="meter-scale"><span>0%</span><span>20%</span><span>35%</span><span>50%+</span></div>
        <p class="xs muted" style="margin:12px 0 0;line-height:1.45">${h.msg}</p>
      </div>
      <div class="card reveal">
        <div class="mini-head"><span>${showNext ? 'Bayaran seterusnya' : 'Bayaran terdekat'}</span>${ico('cal', 20)}</div>
        <div class="big-num tnum" data-count="${(showNext ? inst(np.p) : upSum).toFixed(2)}">${rm(showNext ? inst(np.p) : upSum)}</div>
        <div class="sm muted">${showNext ? `${daysBetween(t, np.d)} hari lagi · ${esc(prov(np.p.providerId).name)}` : arrSum ? `Termasuk tunggakan ${rm(arrSum)}` : 'Dalam 7 hari akan datang'}</div>
        <div class="divider"></div>
        <a class="row between" href="#/amaran" style="text-decoration:none;color:inherit">
          <span class="row"><span class="ico-chip" style="background:${od.length ? 'var(--red-bg)' : '#fde9dc'};color:${od.length ? 'var(--red)' : 'var(--orange)'}">${ico('clock', 18)}</span>
            <span style="min-width:0"><b class="sm" style="display:block">${showNext ? esc(np.p.item) : `${up.length + arr.length} bayaran${arr.length ? ` · ${arr.length} lewat` : ''}`}</b><span class="xs muted" style="white-space:nowrap">${showNext ? fmtD(np.d) : range}</span></span></span>
          ${ico('arrowR', 18)}
        </a>
      </div>
    </div>

    <div class="section-head reveal"><h2>Komitmen semasa</h2><button class="link" data-act="add">${ico('plus', 16)} Tambah</button></div>
    ${byProv.length ? `<div class="prov-scroll reveal">${byProv.map(({ pr, plans }) => `
      <button class="card prov-card" data-filter="${pr.id}">
        <div class="row">${provBadge(pr, 34)}<span class="xs muted">${plans.length} pelan</span></div>
        <div class="amt tnum">${rm(plans.reduce((a, p) => a + inst(p), 0))}<span class="xs muted" style="font-weight:500">/bln</span></div>
        <div class="xs muted" style="margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(pr.name)}</div>
      </button>`).join('')}</div>` : ''}
    <div class="stack">${active().sort((a, b) => nextDue(a) - nextDue(b)).slice(0, 4).map(planRow).join('') || emptyBox('Tiada komitmen aktif', 'Tambah pelan BNPL pertama anda dari TikTok, Shopee, Atome, Grab atau aplikasi lain.')}</div>
    ${fd ? `<div class="card reveal row" style="margin-top:12px"><span class="ico-chip" style="background:var(--mint);color:var(--green)">${ico('spark', 18)}</span><div class="sm"><b>Bebas BNPL pada ${BULAN[fd.getMonth()]} ${fd.getFullYear()}</b><div class="xs muted">Jika tiada pelan baharu ditambah. Baki keseluruhan ${rm(active().reduce((a, p) => a + remaining(p), 0))}.</div></div></div>` : ''}
  `;
}

function viewPlans() {
  const list = S.plans.filter((p) => filterProv === 'all' || p.providerId === filterProv);
  const act = list.filter((p) => !isDone(p)).sort((a, b) => nextDue(a) - nextDue(b));
  const done = list.filter(isDone);
  const owed = act.reduce((a, p) => a + remaining(p), 0);
  return `
    <h1 class="page-title reveal">Komitmen</h1>
    <p class="page-sub reveal">Semua pelan BNPL anda, dari setiap aplikasi.</p>
    <div class="card reveal" style="display:flex;justify-content:space-between;align-items:center">
      <div><div class="xs muted">Baki belum dibayar</div><div class="big-num tnum" style="margin:4px 0 0" data-count="${owed.toFixed(2)}">${rm(owed)}</div></div>
      <button class="btn primary sm" data-act="add">${ico('plus', 16)} Tambah</button>
    </div>
    <div class="chips reveal" style="margin:14px 0 6px">
      <button class="chip ${filterProv === 'all' ? 'on' : ''}" data-filter="all">Semua</button>
      ${S.providers.map((p) => `<button class="chip ${filterProv === p.id ? 'on' : ''}" data-filter="${p.id}"><span class="dot" style="background:${p.color}"></span>${esc(p.name)}</button>`).join('')}
      <button class="chip" data-act="addProv">${ico('plus', 14)} Aplikasi</button>
    </div>
    <div class="section-head reveal" style="margin-top:14px"><h2>Aktif <span class="muted" style="font-weight:500">(${act.length})</span></h2></div>
    <div class="stack">${act.map(planRow).join('') || emptyBox('Tiada pelan aktif', 'Bagus! Tiada ansuran tertunggak untuk penapis ini.')}</div>
    ${done.length ? `<div class="section-head reveal"><h2>Selesai <span class="muted" style="font-weight:500">(${done.length})</span></h2></div><div class="stack">${done.map(planRow).join('')}</div>` : ''}
  `;
}

function viewAlerts() {
  const al = alertsList(), h = health();
  return `
    <h1 class="page-title reveal">Amaran</h1>
    <p class="page-sub reveal">Peringatan bayaran supaya tiada caj lewat.</p>
    ${!S.settings.notify && 'Notification' in window ? `<div class="card reveal row" style="margin-bottom:12px"><span class="ico-chip" style="background:var(--mint);color:var(--green)">${ico('bell', 18)}</span><div class="grow sm" style="flex:1"><b>Hidupkan notifikasi</b><div class="xs muted">Dapatkan peringatan sehari sebelum tarikh bayaran.</div></div><button class="btn primary sm" data-act="notify">Hidupkan</button></div>` : ''}
    ${h.key === 'bad' || h.key === 'warn' ? `<div class="card alert reveal" style="margin-bottom:12px"><span class="ico-chip" style="background:${h.bg};color:${h.color}">${ico('alert', 18)}</span><div><h4>Kesihatan kewangan: ${h.title}</h4><p>${h.pct.toFixed(1)}% pendapatan digunakan untuk BNPL. ${h.msg}</p></div></div>` : ''}
    <div class="stack">
    ${al.length ? al.map((a) => {
      const pr = prov(a.p.providerId);
      const c = a.lvl === 'bad' ? ['var(--red-bg)', 'var(--red)', 'alert'] : a.lvl === 'warn' ? ['var(--amber-bg)', '#b97a12', 'clock'] : ['var(--mint)', 'var(--green)', 'cal'];
      return `<div class="card alert reveal"><span class="ico-chip" style="background:${c[0]};color:${c[1]}">${ico(c[2], 18)}</span>
        <div style="flex:1;min-width:0"><h4>${esc(a.title)}</h4><p>${esc(a.text)}</p>
        <div class="row" style="margin-top:10px;gap:8px"><button class="btn primary sm" data-pay="${a.p.id}">${ico('check', 16)} Sudah bayar</button><button class="btn ghost sm" data-plan="${a.p.id}">Butiran</button></div></div>
        ${provBadge(pr, 30)}</div>`;
    }).join('') : `<div class="card empty reveal"><div class="ill">${ico('shield', 34)}</div><h3 style="margin:0 0 6px">Semua terkawal</h3><p class="muted sm" style="margin:0">Tiada bayaran dalam 7 hari akan datang.</p></div>`}
    </div>
  `;
}

function viewSavings() {
  const sv = S.savings, total = sv.items.reduce((a, x) => a + x.amt, 0), goal = Number(sv.goal) || 1;
  const pct = Math.min(100, (total / goal) * 100), R = 86, C = 2 * Math.PI * R;
  const load = monthlyLoad();
  return `
    <h1 class="page-title reveal">Tabung i-Dayn</h1>
    <p class="page-sub reveal">Simpan sedikit setiap kali ansuran selesai.</p>
    <div class="card reveal" style="text-align:center">
      <div class="ring-wrap">
        <svg width="200" height="200" viewBox="0 0 200 200">
          <defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3fae82"/><stop offset="1" stop-color="#0f4d3a"/></linearGradient></defs>
          <circle cx="100" cy="100" r="${R}" fill="none" stroke="rgba(18,35,28,.08)" stroke-width="16"/>
          <circle class="ring-fg" cx="100" cy="100" r="${R}" fill="none" stroke="url(#rg)" stroke-width="16" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-dash="${C * (1 - pct / 100)}"/>
        </svg>
        <div class="ring-center"><b class="tnum" data-count="${total.toFixed(2)}">${rm(total)}</b><span class="xs muted">daripada ${rm(goal)}</span></div>
      </div>
      <div class="sm muted" style="margin-bottom:14px">${pct.toFixed(0)}% matlamat dana kecemasan</div>
      <div class="row" style="gap:10px"><button class="btn primary" style="flex:1" data-act="deposit">${ico('plus', 18)} Simpan</button><button class="btn ghost" style="flex:1" data-act="goal">${ico('target', 18)} Matlamat</button></div>
    </div>
    ${load ? `<div class="card reveal row" style="margin-top:12px"><span class="ico-chip" style="background:var(--amber-bg);color:#b97a12">${ico('spark', 18)}</span><div class="sm"><b>Cabaran ${rm(load * 0.1)} sebulan</b><div class="xs muted">Simpan 10% daripada ansuran BNPL bulanan anda (${rm(load)}) ke tabung ini.</div></div></div>` : ''}
    <div class="section-head reveal"><h2>Sejarah simpanan</h2></div>
    <div class="card reveal" style="padding:4px 16px">
      ${sv.items.length ? [...sv.items].sort((a, b) => b.date.localeCompare(a.date)).map((x) => `<div class="set-row"><span class="ico-chip" style="background:var(--mint);color:var(--green)">${ico('coins', 18)}</span><div class="grow"><b class="sm">${esc(x.note || 'Simpanan')}</b><div class="xs muted">${fmtD(parseD(x.date))}</div></div><b class="sm tnum" style="color:var(--green-2)">+${rm(x.amt)}</b><button class="icon-btn" style="width:32px;height:32px;color:var(--muted)" data-delsave="${x.id}" aria-label="Padam">${ico('x', 16)}</button></div>`).join('') : '<p class="muted sm" style="text-align:center;padding:16px 0">Belum ada simpanan.</p>'}
    </div>
  `;
}

let deferredInstall = null;
function viewSettings() {
  const counts = (id) => S.plans.filter((p) => p.providerId === id).length;
  return `
    <h1 class="page-title reveal">Tetapan</h1>
    <p class="page-sub reveal">Profil, aplikasi BNPL dan data anda.</p>
    <div class="card reveal">
      <div class="field" style="margin-top:0"><label for="fName">Nama panggilan</label><input class="input" id="fName" value="${esc(S.profile.name)}" placeholder="cth. Aina" autocomplete="given-name"></div>
      <div class="field"><label for="fInc">Pendapatan bersih bulanan (RM)</label><input class="input tnum" id="fInc" type="number" inputmode="decimal" min="0" step="50" value="${S.profile.income || ''}" placeholder="3500"></div>
      <p class="xs muted" style="margin:8px 0 0">Digunakan untuk mengira peratus kesihatan kewangan. Data kekal dalam peranti anda sahaja.</p>
    </div>

    <div class="section-head reveal"><h2>Aplikasi BNPL</h2><button class="link" data-act="addProv">${ico('plus', 16)} Tambah</button></div>
    <div class="card reveal" style="padding:4px 16px">
      ${S.providers.map((p) => `<div class="set-row">${provBadge(p, 36)}<div class="grow"><b class="sm">${esc(p.name)}</b><div class="xs muted">${counts(p.id)} pelan${p.builtin ? ' · lalai' : ''}</div></div>${p.builtin ? '' : `<button class="icon-btn" style="width:34px;height:34px;color:var(--red)" data-delprov="${p.id}" aria-label="Buang ${esc(p.name)}">${ico('trash', 17)}</button>`}</div>`).join('')}
    </div>

    <div class="section-head reveal"><h2>Aplikasi & data</h2></div>
    <div class="card reveal" style="padding:4px 16px">
      <div class="set-row"><span class="ico-chip" style="background:var(--mint);color:var(--green)">${ico('bell', 18)}</span><div class="grow"><b class="sm">Notifikasi peringatan</b><div class="xs muted">Sehari sebelum tarikh bayaran</div></div><button class="switch ${S.settings.notify ? 'on' : ''}" data-act="notify" role="switch" aria-checked="${S.settings.notify}" aria-label="Notifikasi"></button></div>
      <div class="set-row" id="installRow" ${deferredInstall ? '' : 'hidden'}><span class="ico-chip" style="background:var(--mint);color:var(--green)">${ico('phone', 18)}</span><div class="grow"><b class="sm">Pasang i-Dayn Shield X</b><div class="xs muted">Tambah ke skrin utama</div></div><button class="btn primary sm" data-act="install">Pasang</button></div>
      <div class="set-row"><span class="ico-chip" style="background:var(--mint);color:var(--green)">${ico('download', 18)}</span><div class="grow"><b class="sm">Eksport data</b><div class="xs muted">Simpan salinan JSON</div></div><button class="btn ghost sm" data-act="export">Eksport</button></div>
      <div class="set-row"><span class="ico-chip" style="background:var(--mint);color:var(--green)">${ico('upload', 18)}</span><div class="grow"><b class="sm">Import data</b><div class="xs muted">Pulihkan daripada fail JSON</div></div><label class="btn ghost sm" style="cursor:pointer">Import<input type="file" accept="application/json,.json" id="importFile" hidden></label></div>
      <div class="set-row"><span class="ico-chip" style="background:var(--red-bg);color:var(--red)">${ico('refresh', 18)}</span><div class="grow"><b class="sm">Set semula data</b><div class="xs muted">Padam semua & muat data contoh</div></div><button class="btn danger sm" data-act="reset">Set semula</button></div>
    </div>
    <p class="xs muted" style="text-align:center;margin-top:22px">i-Dayn Shield X v1.1 · Jejak BNPL dengan tenang.<br>Bukan nasihat kewangan. Untuk bantuan hutang, hubungi AKPK.</p>
  `;
}

/* ---------- sheets ---------- */
function openSheet(html, onMount) {
  const sh = $('#sheet'), bd = $('#backdrop');
  $('#sheetBody').innerHTML = html;
  sh.hidden = false; bd.hidden = false;
  requestAnimationFrame(() => { sh.classList.add('show'); bd.classList.add('show'); });
  onMount && onMount($('#sheetBody'));
}
function closeSheet() {
  const sh = $('#sheet'), bd = $('#backdrop');
  sh.classList.remove('show'); bd.classList.remove('show');
  setTimeout(() => { sh.hidden = true; bd.hidden = true; $('#sheetBody').innerHTML = ''; }, 420);
}

function openPlanSheet(editId) {
  const ed = editId ? S.plans.find((p) => p.id === editId) : null;
  let sel = ed ? ed.providerId : (filterProv !== 'all' ? filterProv : S.providers[0]?.id);
  const t = today();
  openSheet(`
    <h3>${ed ? 'Kemas kini komitmen' : 'Tambah komitmen BNPL'}</h3>
    <p class="sm muted" style="margin:0">Pilih aplikasi dan masukkan butiran ansuran.</p>
    <div class="field"><label>Aplikasi</label><div class="chips" id="provPick">
      ${S.providers.map((p) => `<button type="button" class="chip ${p.id === sel ? 'on' : ''}" data-pick="${p.id}"><span class="dot" style="background:${p.color}"></span>${esc(p.name)}</button>`).join('')}
      <button type="button" class="chip" data-act="addProv">${ico('plus', 14)} Lain</button></div></div>
    <form id="planForm">
      <div class="field"><label for="pItem">Barang / kedai</label><input class="input" id="pItem" required maxlength="60" placeholder="cth. Blender, baju raya" value="${esc(ed?.item || '')}"></div>
      <div class="field-row">
        <div class="field"><label for="pTotal">Jumlah (RM)</label><input class="input tnum" id="pTotal" type="number" inputmode="decimal" min="1" step="0.01" required placeholder="300.00" value="${ed?.total ?? ''}"></div>
        <div class="field"><label for="pMonths">Ansuran</label><select class="input" id="pMonths">${[1, 2, 3, 4, 6, 9, 12, 18, 24].map((m) => `<option value="${m}" ${(ed?.months ?? 3) === m ? 'selected' : ''}>${m} bulan</option>`).join('')}</select></div>
      </div>
      <div class="field-row">
        <div class="field"><label for="pStart">Bayaran pertama</label><input class="input" id="pStart" type="date" required value="${ed?.start || isoD(addMonths(t, 1))}"></div>
        <div class="field"><label for="pPaid">Sudah dibayar</label><input class="input tnum" id="pPaid" type="number" min="0" step="1" value="${ed?.paid ?? 0}"></div>
      </div>
      <div class="preview"><span class="sm muted">Ansuran bulanan</span><b class="tnum" id="pPrev">RM 0.00</b></div>
      <button class="btn primary block" style="margin-top:16px" type="submit">${ico('check', 18)} ${ed ? 'Simpan perubahan' : 'Simpan komitmen'}</button>
    </form>`, (root) => {
    const upd = () => { const tot = Number($('#pTotal', root).value) || 0, m = Number($('#pMonths', root).value) || 1; $('#pPrev', root).textContent = rm(tot / m); };
    ['pTotal', 'pMonths'].forEach((id) => $('#' + id, root).addEventListener('input', upd)); upd();
    $('#provPick', root).addEventListener('click', (e) => { const b = e.target.closest('[data-pick]'); if (!b) return; sel = b.dataset.pick; $$('[data-pick]', root).forEach((x) => x.classList.toggle('on', x === b)); });
    $('#planForm', root).addEventListener('submit', (e) => {
      e.preventDefault();
      if (!sel) return toast('Pilih aplikasi dahulu');
      const months = Number($('#pMonths', root).value);
      const data = { providerId: sel, item: $('#pItem', root).value.trim(), total: Math.round(Number($('#pTotal', root).value) * 100) / 100, months, start: $('#pStart', root).value, paid: Math.max(0, Math.min(months, Number($('#pPaid', root).value) || 0)) };
      if (ed) Object.assign(ed, data); else S.plans.push({ id: uid(), created: Date.now(), ...data });
      save(); closeSheet(); refresh(); toast(ed ? 'Komitmen dikemas kini' : 'Komitmen ditambah ✓');
    });
  });
}

function openPlanDetail(id) {
  const p = S.plans.find((x) => x.id === id); if (!p) return;
  const pr = prov(p.providerId), t = today();
  openSheet(`
    <div class="row" style="gap:12px">${provBadge(pr, 48)}<div style="min-width:0"><h3 style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(p.item)}</h3><div class="sm muted">${esc(pr.name)}</div></div></div>
    <div class="grid2" style="margin-top:16px">
      <div class="card" style="padding:14px"><div class="xs muted">Ansuran</div><b class="tnum">${rm(inst(p))}</b></div>
      <div class="card" style="padding:14px"><div class="xs muted">Baki</div><b class="tnum">${rm(remaining(p))}</b></div>
    </div>
    <div class="sched">${Array.from({ length: p.months }, (_, i) => { const d = dueOf(p, i), on = i < p.paid, late = !on && d < t;
      return `<div class="sched-row"><span class="tick ${on ? 'on' : ''}">${on ? ico('check', 14, 3) : ''}</span><div style="flex:1"><b class="sm">Ansuran ${i + 1}</b><div class="xs muted">${fmtD(d)}</div></div>${late ? '<span class="pill bad">Tertunggak</span>' : on ? '<span class="pill done">Dibayar</span>' : ''}<b class="sm tnum">${rm(inst(p))}</b></div>`; }).join('')}</div>
    <div class="row" style="gap:10px;margin-top:16px">
      ${isDone(p) ? '' : `<button class="btn primary" style="flex:2" data-pay="${p.id}">${ico('check', 18)} Tanda dibayar</button>`}
      ${p.paid > 0 ? `<button class="btn ghost" style="flex:1" data-unpay="${p.id}">Batal</button>` : ''}
    </div>
    <div class="row" style="gap:10px;margin-top:10px">
      <button class="btn ghost" style="flex:1" data-edit="${p.id}">Sunting</button>
      <button class="btn danger" style="flex:1" data-del="${p.id}">${ico('trash', 16)} Padam</button>
    </div>`);
}

function openProvSheet() {
  let color = SWATCHES[4];
  const have = new Set(S.providers.map((p) => p.name.toLowerCase()));
  openSheet(`
    <h3>Tambah aplikasi BNPL</h3>
    <p class="sm muted" style="margin:0">Pilih daripada cadangan atau taip nama sendiri.</p>
    <div class="field"><label>Cadangan di Malaysia</label><div class="chips wrap" style="flex-wrap:wrap">
      ${SUGGESTED.filter(([n]) => !have.has(n.toLowerCase())).map(([n, c]) => `<button type="button" class="chip" data-sug="${esc(n)}" data-c="${c}"><span class="dot" style="background:${c}"></span>${esc(n)}</button>`).join('') || '<span class="xs muted">Semua cadangan sudah ditambah.</span>'}
    </div></div>
    <form id="provForm">
      <div class="field"><label for="vName">Nama aplikasi</label><input class="input" id="vName" required maxlength="32" placeholder="cth. Lazada PayLater"></div>
      <div class="field"><label>Warna</label><div class="swatches">${SWATCHES.map((c) => `<button type="button" class="swatch ${c === color ? 'on' : ''}" data-sw="${c}" style="background:${c}" aria-label="Warna ${c}"></button>`).join('')}</div></div>
      <div class="preview"><span class="row" id="vPrev"></span><span class="xs muted">Pratonton</span></div>
      <button class="btn primary block" style="margin-top:16px" type="submit">${ico('plus', 18)} Tambah aplikasi</button>
    </form>`, (root) => {
    const name = $('#vName', root);
    const prev = () => { const n = name.value.trim() || 'Aplikasi baharu'; $('#vPrev', root).innerHTML = provBadge({ color, short: shortOf(n) }, 34) + `<b class="sm">${esc(n)}</b>`; };
    const pickSw = (c) => { color = c; $$('[data-sw]', root).forEach((x) => x.classList.toggle('on', x.dataset.sw === c)); prev(); };
    name.addEventListener('input', prev); prev();
    root.addEventListener('click', (e) => {
      const s = e.target.closest('[data-sw]'); if (s) pickSw(s.dataset.sw);
      const g = e.target.closest('[data-sug]'); if (g) { name.value = g.dataset.sug; if (!SWATCHES.includes(g.dataset.c)) SWATCHES.push(g.dataset.c); color = g.dataset.c; pickSw(color); }
    });
    $('#provForm', root).addEventListener('submit', (e) => {
      e.preventDefault();
      const n = name.value.trim(); if (!n) return;
      if (S.providers.some((p) => p.name.toLowerCase() === n.toLowerCase())) return toast('Aplikasi ini sudah ada');
      S.providers.push({ id: uid(), name: n, short: shortOf(n), color, builtin: false });
      save(); closeSheet(); refresh(); toast(`${n} ditambah ✓`);
    });
  });
}

function openDeposit() {
  openSheet(`<h3>Simpan ke Tabung</h3><p class="sm muted" style="margin:0">Setiap ringgit membina ruang untuk masa depan.</p>
    <form id="depForm"><div class="chips" style="margin-top:14px">${[10, 20, 50, 100].map((v) => `<button type="button" class="chip" data-q="${v}">RM ${v}</button>`).join('')}</div>
    <div class="field"><label for="dAmt">Jumlah (RM)</label><input class="input tnum" id="dAmt" type="number" inputmode="decimal" min="0.01" step="0.01" required placeholder="50.00"></div>
    <div class="field"><label for="dNote">Catatan</label><input class="input" id="dNote" maxlength="40" placeholder="cth. Selesai bayar Atome"></div>
    <button class="btn primary block" style="margin-top:16px" type="submit">${ico('check', 18)} Simpan</button></form>`, (root) => {
    root.addEventListener('click', (e) => { const q = e.target.closest('[data-q]'); if (q) $('#dAmt', root).value = q.dataset.q; });
    $('#depForm', root).addEventListener('submit', (e) => { e.preventDefault(); const amt = Math.round(Number($('#dAmt', root).value) * 100) / 100; if (!(amt > 0)) return; S.savings.items.push({ id: uid(), amt, note: $('#dNote', root).value.trim(), date: isoD(today()) }); save(); closeSheet(); refresh(); toast(`+${rm(amt)} ke Tabung i-Dayn`); });
  });
}
function openGoal() {
  openSheet(`<h3>Matlamat tabung</h3><form id="gForm"><div class="field"><label for="gAmt">Sasaran (RM)</label><input class="input tnum" id="gAmt" type="number" min="1" step="1" required value="${S.savings.goal}"></div>
    <p class="xs muted">Cadangan: dana kecemasan sekurang-kurangnya 3 bulan perbelanjaan.</p><button class="btn primary block" style="margin-top:12px" type="submit">Simpan</button></form>`, (root) => {
    $('#gForm', root).addEventListener('submit', (e) => { e.preventDefault(); S.savings.goal = Number($('#gAmt', root).value) || S.savings.goal; save(); closeSheet(); refresh(); toast('Matlamat dikemas kini'); });
  });
}

/* ---------- toast ---------- */
let tt;
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 2200); }

/* ---------- notifications ---------- */
async function toggleNotify() {
  if (S.settings.notify) { S.settings.notify = false; save(); refresh(); return toast('Notifikasi dimatikan'); }
  if (!('Notification' in window)) return toast('Peranti ini tidak menyokong notifikasi');
  const perm = await Notification.requestPermission();
  S.settings.notify = perm === 'granted'; save(); refresh();
  toast(perm === 'granted' ? 'Notifikasi dihidupkan ✓' : 'Kebenaran notifikasi ditolak');
  if (perm === 'granted') { S.settings.lastNotified = ''; checkNotify(); }
}
async function checkNotify() {
  if (!S.settings.notify || !('Notification' in window) || Notification.permission !== 'granted') return;
  const key = isoD(today()); if (S.settings.lastNotified === key) return;
  const due = [...overdue(), ...upcoming(1)]; if (!due.length) return;
  const total = due.reduce((a, x) => a + inst(x.p), 0);
  const body = due.map((x) => `${prov(x.p.providerId).name}: ${rm(inst(x.p))}`).join('\n');
  try {
    const reg = await navigator.serviceWorker?.ready;
    const opts = { body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'idayn-due' };
    reg ? reg.showNotification(`i-Dayn Shield X: ${rm(total)} perlu dibayar`, opts) : new Notification(`i-Dayn Shield X: ${rm(total)} perlu dibayar`, opts);
    S.settings.lastNotified = key; save();
  } catch {}
}

/* ---------- events ---------- */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act],[data-plan],[data-pay],[data-unpay],[data-edit],[data-del],[data-filter],[data-delprov],[data-delsave]');
  if (!el) return;
  const d = el.dataset;
  if (d.filter) { filterProv = d.filter; if (route().r.id !== 'komitmen') location.hash = '#/komitmen'; else refresh(); return; }
  if (d.plan) return openPlanDetail(d.plan);
  if (d.pay) { const p = S.plans.find((x) => x.id === d.pay); if (p && !isDone(p)) { p.paid++; save(); if ($('#sheet').classList.contains('show')) openPlanDetail(p.id); refresh(); toast(isDone(p) ? `🎉 ${p.item} selesai dibayar!` : `Ansuran ${p.paid}/${p.months} ditanda dibayar`); } return; }
  if (d.unpay) { const p = S.plans.find((x) => x.id === d.unpay); if (p && p.paid > 0) { p.paid--; save(); openPlanDetail(p.id); refresh(); } return; }
  if (d.edit) return openPlanSheet(d.edit);
  if (d.del) { if (confirm('Padam komitmen ini?')) { S.plans = S.plans.filter((x) => x.id !== d.del); save(); closeSheet(); refresh(); toast('Komitmen dipadam'); } return; }
  if (d.delprov) { const n = S.plans.filter((p) => p.providerId === d.delprov).length; if (confirm(n ? `Buang aplikasi ini beserta ${n} pelan?` : 'Buang aplikasi ini?')) { S.providers = S.providers.filter((p) => p.id !== d.delprov); S.plans = S.plans.filter((p) => p.providerId !== d.delprov); if (filterProv === d.delprov) filterProv = 'all'; save(); refresh(); } return; }
  if (d.delsave) { S.savings.items = S.savings.items.filter((x) => x.id !== d.delsave); save(); refresh(); return; }
  switch (d.act) {
    case 'add': return openPlanSheet();
    case 'addProv': return openProvSheet();
    case 'deposit': return openDeposit();
    case 'goal': return openGoal();
    case 'notify': return toggleNotify();
    case 'healthInfo': return openSheet(`<h3>Kesihatan kewangan</h3><p class="sm muted">Peratus ansuran BNPL bulanan berbanding pendapatan bersih anda.</p>
      <div class="stack" style="margin-top:12px">${[['#2f8f6b', 'Bawah 20%', 'Dalam kawalan'], ['#e2a43a', '20% – 35%', 'Berhati-hati'], ['#d9574f', '35% – 50%', 'Berisiko'], ['#a3302a', '50% ke atas', 'Kritikal']].map(([c, r, l]) => `<div class="sched-row"><span class="dot" style="width:12px;height:12px;border-radius:50%;background:${c}"></span><b class="sm" style="flex:1">${l}</b><span class="sm muted">${r}</span></div>`).join('')}</div>
      <button class="btn ghost block" style="margin-top:16px" onclick="location.hash='#/tetapan'">Kemas kini pendapatan</button>`);
    case 'export': {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `i-dayn-${isoD(today())}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); return toast('Data dieksport');
    }
    case 'reset': if (confirm('Padam semua data dan muat semula data contoh?')) { S = seed(); save(); filterProv = 'all'; refresh(); toast('Data diset semula'); } return;
    case 'install': if (deferredInstall) { deferredInstall.prompt(); deferredInstall.userChoice.finally(() => { deferredInstall = null; refresh(); }); } return;
  }
});
document.addEventListener('change', (e) => {
  if (e.target.id === 'fName') { S.profile.name = e.target.value.trim(); save(); greet(); toast('Disimpan'); }
  if (e.target.id === 'fInc') { S.profile.income = Math.max(0, Number(e.target.value) || 0); save(); toast('Pendapatan dikemas kini'); }
  if (e.target.id === 'importFile' && e.target.files[0]) {
    e.target.files[0].text().then((txt) => { const d = JSON.parse(txt); if (!d.plans || !d.providers) throw 0; S = d; save(); refresh(); greet(); toast('Data diimport ✓'); }).catch(() => toast('Fail tidak sah'));
  }
});
$('#backdrop').addEventListener('click', closeSheet);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#sheet').hidden) closeSheet(); });
// swipe down to close sheet
(() => { let y0 = null; const sh = $('#sheet');
  sh.addEventListener('touchstart', (e) => { if (sh.scrollTop <= 0) y0 = e.touches[0].clientY; }, { passive: true });
  sh.addEventListener('touchmove', (e) => { if (y0 == null) return; const dy = e.touches[0].clientY - y0; if (dy > 0) sh.style.transform = `translate(-50%, ${dy}px)`; }, { passive: true });
  sh.addEventListener('touchend', (e) => { if (y0 == null) return; const dy = e.changedTouches[0].clientY - y0; sh.style.transform = ''; y0 = null; if (dy > 110) closeSheet(); });
})();
window.addEventListener('scroll', () => $('#topbar').classList.toggle('scrolled', scrollY > 8), { passive: true });
window.addEventListener('hashchange', render);
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstall = e; const r = $('#installRow'); if (r) r.hidden = false; });

function greet() {
  const h = new Date().getHours();
  const w = h < 12 ? 'Selamat pagi' : h < 15 ? 'Selamat tengah hari' : h < 19 ? 'Selamat petang' : 'Selamat malam';
  $('#greet').textContent = S.profile.name ? `${w}, ${S.profile.name}` : w;
}

/* ---------- boot ---------- */
$('#topAdd').innerHTML = ico('plus', 22, 2.2);
$('#topAdd').addEventListener('click', () => openPlanSheet());
greet();
render();
// splash: finish the bar once the first screen and fonts are ready, then fade out
(() => {
  const sp = document.getElementById('splash'); if (!sp || !window.__splash) return;
  const t0 = performance.now(), MIN = 1300;
  window.__splash.set(78);
  const fonts = document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve();
  const imgs = new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
  const cap = new Promise((r) => setTimeout(r, 3500)); // never hang on a slow network
  fonts.then(() => window.__splash.set(88));
  Promise.race([Promise.all([fonts, imgs]), cap]).then(() => {
    clearInterval(window.__splashTick);
    window.__splash.set(100);
    setTimeout(() => { sp.classList.add('done'); document.documentElement.style.background = '#eaf2ed'; setTimeout(() => sp.remove(), 600); }, Math.max(350, MIN - (performance.now() - t0)));
  });
})();
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').then(() => checkNotify()).catch(() => {});
}
})();
