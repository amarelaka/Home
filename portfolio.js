import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, doc, getDoc, runTransaction, serverTimestamp, writeBatch } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const fb = getApps().length ? getApp() : initializeApp({ apiKey: "AIzaSyCQUjnlabQIa7kAaNnDaYvjyAf9eY_yoRo", authDomain: "amaralakas.firebaseapp.com", projectId: "amaralakas", appId: "1:84410073493:web:cf26a68ff4073748fe369c" });
const auth = getAuth(fb), db = getFirestore(fb);
const T = (b, e) => localStorage.getItem('amar-elaka-lang') === 'en' ? e : b;
let redraw = () => {};
function toast(msg) {
  document.getElementById('pfToast')?.remove();
  const n = document.createElement('div'); n.id = 'pfToast'; n.textContent = msg; document.body.appendChild(n);
  setTimeout(() => n.remove(), 2500);
}
function copyLink(text) {
  const done = () => toast(T('লিংক কপি হয়েছে', 'Link copied'));
  const fallback = () => {
    const a = document.createElement('textarea'); a.value = text; a.readOnly = true; a.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(a); a.select();
    const ok = document.execCommand('copy'); a.remove();
    ok ? done() : toast(text);
  };
  navigator.clipboard ? navigator.clipboard.writeText(text).then(done, fallback) : fallback();
}
async function removePortfolio(p) {
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, 'portfolios', user.uid));
    batch.delete(doc(db, 'portfolioSlugs', p.slug));
    await batch.commit();
    localStorage.removeItem('pf:/portfolio/' + p.slug); localStorage.removeItem('pf:/portfolio');
    history.replaceState(null, '', '/portfolio');
    toast(T('পোর্টফোলিও ডিলিট হয়েছে', 'Portfolio deleted'));
    open_();
  } catch (e) { toast(T('ডিলিট হয়নি', 'Not deleted') + ' (' + (e.code || e.message) + ')'); }
}
const app = document.getElementById('pfRoot'), $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const DESIGNS = { arch: ['আর্চ', 'Arch'], cover: ['ম্যাগাজিন কভার', 'Magazine cover'], stack: ['ফটো স্ট্যাক', 'Photo stack'], wave: ['ওয়েভ', 'Wave'], glass: ['গ্লাস', 'Glass'], noir: ['রয়্যাল গোল্ড', 'Royal gold'], aurora: ['অরোরা', 'Aurora'], neon: ['নিয়ন', 'Neon'], luxe: ['আইভরি লাক্স', 'Ivory luxe'] };
const BRANDS = { 'facebook.com': 'facebook', 'fb.com': 'facebook', 'instagram.com': 'instagram', 'youtube.com': 'youtube', 'youtu.be': 'youtube', 'tiktok.com': 'tiktok', 'x.com': 'x-twitter', 'twitter.com': 'x-twitter', 'linkedin.com': 'linkedin', 'github.com': 'github', 'wa.me': 'whatsapp', 'whatsapp.com': 'whatsapp', 't.me': 'telegram', 'snapchat.com': 'snapchat', 'pinterest.com': 'pinterest', 'threads.net': 'threads', 'threads.com': 'threads', 'spotify.com': 'spotify', 'discord.gg': 'discord', 'reddit.com': 'reddit', 'behance.net': 'behance' };
let user = null, d = null, saved = null;

function fixUrl(v) {
  v = (v || '').trim();
  if (!v) return '';
  if (/^[^\s/@]+@[^\s/@]+\.[a-z]+$/i.test(v)) return 'mailto:' + v;
  try { const u = new URL(/^https?:\/\//i.test(v) ? v : 'https://' + v); return u.hostname.includes('.') ? u.href : ''; } catch { return ''; }
}
function icon(v) {
  const url = fixUrl(v);
  if (!url) return '<i class="fa-solid fa-link"></i>';
  if (url.startsWith('mailto:')) return '<i class="fa-solid fa-envelope"></i>';
  const host = new URL(url).hostname;
  const key = Object.keys(BRANDS).find(k => host === k || host.endsWith('.' + k));
  return key ? `<i class="fa-brands fa-${BRANDS[key]}"></i>` : `<img src="https://www.google.com/s2/favicons?domain=${esc(host)}&sz=64" alt="">`;
}
const ytId = v => (v || '').match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/|live\/)([\w-]{11})/)?.[1];
const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const COLORS = { facebook: '#1877f2', instagram: 'radial-gradient(circle at 30% 107%,#fdf497 0 5%,#fd5949 45%,#d6249f 60%,#285aeb 90%)', youtube: '#f00', tiktok: '#000', 'x-twitter': '#000', linkedin: '#0a66c2', github: '#181717', whatsapp: '#25d366', telegram: '#229ed9', snapchat: '#e6c200', pinterest: '#e60023', threads: '#000', spotify: '#1db954', discord: '#5865f2', reddit: '#ff4500', behance: '#1769ff' };
function badge(l) {
  const i = icon(l), k = i.match(/fa-brands fa-([\w-]+)/)?.[1];
  return `<span class="badge${i.startsWith('<img') ? ' fav' : ''}" style="background:${COLORS[k] || (i.startsWith('<img') ? '#fff' : '#7c3aed')}">${i}</span>`;
}
function card(p) {
  const name = esc(`${p.first} ${p.last}`), job = `<p class="job">${esc(p.job)}</p>`, h1 = `<h1>${name}</h1>`;
  const pic = cls => p.photo ? `<img class="${cls}" src="${esc(p.photo)}" alt="${name}">` : `<span class="${cls} ph"><i class="fa-solid fa-user"></i></span>`;
  const kind = DESIGNS[p.design] ? p.design : 'arch';
  const head = kind === 'cover' ? `<header ${p.shots[0] ? `style="background-image:linear-gradient(#0004,#0004),url('${esc(p.shots[0])}')"` : ''}>${job}${h1}</header>${pic('photo')}`
    : kind === 'stack' ? `${h1}<div class="wins">${[1, 2, 3].map(n => `<figure class="w${n}"><figcaption><i>●●●</i>00000.jpg</figcaption><div class="tint">${pic('win')}</div></figure>`).join('')}</div>${job}`
    : `<header>${pic('photo')}</header>${h1}${job}`;
  return `<article class="card ${kind}">${head}
  <nav class="icons">${p.links.map(l => fixUrl(l) && `<a href="${esc(fixUrl(l))}" target="_blank" rel="noopener nofollow" aria-label="${esc(l)}">${badge(l)}</a>`).join('')}</nav>
  <p class="bio">${esc(p.bio)}</p>${p.videos.map(ytId).filter(Boolean).map(id => `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="YouTube" allowfullscreen></iframe>`).join('')}
  <div class="links">${(p.buttons || []).filter(b => fixUrl(b.u)).map((b, n) => `<a href="${esc(fixUrl(b.u))}" target="_blank" rel="noopener nofollow">${badge(b.u)}<b>${esc(b.t || b.u)}</b><small>${String(n + 1).padStart(2, '0')}</small></a>`).join('')}</div>
  <div class="shots">${p.shots.map(s => `<img src="${esc(s)}" alt="স্ক্রিনশট" loading="lazy">`).join('')}</div></article>`;
}
function view(p, owner, preview) {
  redraw = () => view(p, owner, preview);
  app.innerHTML = `<div class="bar"><span>${preview ? `<button id="back">${T('ফিরে যান', 'Back')}</button>` : `<button id="copy" aria-label="লিংক কপি"><i class="fa-solid fa-copy"></i></button> ${owner ? '<button id="edit" aria-label="সম্পাদনা"><i class="fa-solid fa-pencil"></i></button> <button id="del" aria-label="ডিলিট"><i class="fa-solid fa-trash"></i></button>' : ''}`}</span></div>${card(p)}`;
  if (!preview) try { localStorage.setItem('pf:' + location.pathname, JSON.stringify(p)); } catch {}
  if (preview) $('back').onclick = form;
  else {
    $('copy').onclick = () => copyLink(`${location.origin}/portfolio/${p.slug}`);
    if (owner) $('del').onclick = () => {
      const b = $('del');
      if (b.dataset.sure) { b.disabled = true; return removePortfolio(p); }
      b.dataset.sure = 1; b.textContent = T('ডিলিট করবেন? আবার চাপুন', 'Delete? Tap again');
      setTimeout(() => { delete b.dataset.sure; b.innerHTML = '<i class="fa-solid fa-trash"></i>'; }, 4000);
    };
    if (owner) $('edit').onclick = () => { d = { buttons: [], ...structuredClone(p) }; form(); };
  }
}
async function upload(blob) {
  const fd = new FormData(); fd.append('file', blob); fd.append('upload_preset', 'amar_elaka_preset');
  const r = await fetch('https://api.cloudinary.com/v1_1/y2k19sbu/image/upload', { method: 'POST', body: fd });
  if (!r.ok) throw new Error(T('ছবি আপলোড ব্যর্থ', 'Photo upload failed'));
  return (await r.json()).secure_url;
}
function form() {
  redraw = form;
  const field = (k, t) => `<label for="${k}">${t}</label><input id="${k}" value="${esc(d[k])}" maxlength="60">`;
  const rows = (k, t, ph) => `<label>${t}</label>${d[k].map((v, i) => `<div class="row">${k === 'links' ? `<span id="ic${i}">${icon(v)}</span>` : ''}<input data-k="${k}" data-i="${i}" value="${esc(v)}" placeholder="${ph}"><button data-del="${k}" data-i="${i}" aria-label="মুছুন">✕</button></div>`).join('')}<button data-add="${k}">${T('+ যোগ করুন', '+ Add')}</button>`;
  app.innerHTML = `<div class="bar"><span></span><button id="preview">${T('প্রিভিউ', 'Preview')}</button></div><h2>${T('আমার বায়ো পেজ', 'My Bio Page')}</h2><div class="form"><p>${T('এখানে দেওয়া তথ্য লিংক থাকলে যে কেউ দেখতে পারবে।', 'Anyone with the link can see this information.')}</p>
  ${field('first', T('নাম (ইংরেজিতে)', 'First name (in English)'))}${field('last', T('পদবি (ইংরেজিতে)', 'Surname (in English)'))}${field('job', T('মূল পেশা', 'Profession'))}
  <label>${T('ডিজাইন বাছুন', 'Choose a design')}</label><div class="picker">${Object.entries(DESIGNS).map(([k, v]) => `<div class="tpl ${k === d.design ? 'on' : ''}" data-tpl="${k}" role="button" tabindex="0"><div inert>${card({ ...d, design: k, first: d.first || 'আপনার', last: d.last || 'নাম', job: d.job || 'পেশা', links: ['facebook.com', 'instagram.com', 'youtube.com'], videos: [], shots: d.shots.slice(0, 1), buttons: [{ t: 'আমার ওয়েবসাইট', u: 'amarelaka.shop' }] })}</div>${T(...v)}</div>`).join('')}</div>
  <label class="pf-up">${d.photo ? `<img src="${esc(d.photo)}" alt="">` : '<i class="fa-solid fa-camera"></i>'}<span>${T('প্রোফাইল ছবি আপলোড করুন', 'Upload profile photo')}</span><input type="file" id="pic" accept="image/*" hidden></label>
  <label for="bio">${T('বিস্তারিত বায়ো', 'Detailed bio')}</label><textarea id="bio" rows="6" maxlength="2000">${esc(d.bio)}</textarea>
  ${rows('links', T('সোশ্যাল মিডিয়া ও ওয়েবসাইট লিংক', 'Social media and website links'), 'instagram.com/username')}<label>${T('নামসহ বাটন লিংক', 'Button links with titles')}</label>${d.buttons.map((b, i) => `<div class="box"><input data-b="t" data-i="${i}" value="${esc(b.t)}" placeholder="${T('বাটনের নাম', 'Button title')}" maxlength="60"><input data-b="u" data-i="${i}" value="${esc(b.u)}" placeholder="${T('লিংক', 'Link')}"><button data-del="buttons" data-i="${i}">${T('মুছুন', 'Delete')}</button></div>`).join('')}<button id="addBtn">${T('+ বাটন যোগ করুন', '+ Add button')}</button>
  ${rows('videos', T('YouTube ভিডিও', 'YouTube videos'), 'https://youtu.be/...')}
  <label class="pf-up"><i class="fa-solid fa-images"></i><span>${T('স্ক্রিনশট আপলোড করুন (সর্বোচ্চ ৬টি)', 'Upload screenshots (up to 6)')}</span><input type="file" id="shot" accept="image/*" multiple hidden></label><div class="thumbs">${d.shots.map((s, i) => `<button data-del="shots" data-i="${i}" aria-label="মুছুন"><img src="${esc(s)}" alt=""> ✕</button>`).join('')}</div>
  <button class="primary" id="save">${T('সেভ করুন', 'Save')}</button></div>`;
  app.querySelectorAll('.tpl .card').forEach(c => c.style.zoom = (c.parentElement.clientWidth || 150) / 360);
  app.querySelectorAll('[data-tpl]').forEach(el => el.onclick = () => { d.design = el.dataset.tpl; const y = scrollY; form(); scrollTo(0, y); });
  app.querySelectorAll('[data-b]').forEach(el => el.oninput = () => d.buttons[el.dataset.i][el.dataset.b] = el.value);
  $('addBtn').onclick = () => { if (d.buttons.length < 10) d.buttons.push({ t: '', u: '' }); form(); };
  app.querySelectorAll('#first,#last,#job,#bio').forEach(el => el.oninput = () => d[el.id] = el.value);
  app.querySelectorAll('[data-k]').forEach(el => el.oninput = () => { const { k, i } = el.dataset; d[k][i] = el.value; if (k === 'links') $('ic' + i).innerHTML = icon(el.value); });
  app.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { const a = d[b.dataset.add]; if (a.length < (b.dataset.add === 'links' ? 12 : 4)) a.push(''); form(); });
  app.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { d[b.dataset.del].splice(b.dataset.i, 1); form(); });
  $('preview').onclick = () => view(d, false, true);
  $('pic').onchange = e => e.target.files[0] && crop(e.target.files[0]);
  $('shot').onchange = async e => {
    const files = [...e.target.files].slice(0, 6 - d.shots.length).filter(f => f.size <= 5e6);
    $('save').disabled = true; $('save').textContent = T('আপলোড হচ্ছে…', 'Uploading…');
    try { for (const f of files) d.shots.push(await upload(f)); } catch (err) { toast(err.message); }
    form();
  };
  $('save').onclick = save;
}
function crop(file) {
  const img = $('cropImg'), box = $('crop'), src = URL.createObjectURL(file);
  let c;
  const close = () => { c?.destroy(); c = null; box.style.display = 'none'; URL.revokeObjectURL(src); };
  box.style.display = 'flex';
  img.onload = () => c = new Cropper(img, { aspectRatio: 1, viewMode: 1, dragMode: 'move', autoCropArea: .9 });
  img.src = src;
  $('cropNo').onclick = () => { close(); form(); };
  $('cropOk').onclick = () => c?.getCroppedCanvas({ width: 800, height: 800, fillColor: '#fff' }).toBlob(async blob => {
    close();
    try { d.photo = await upload(blob); } catch (err) { toast(err.message); }
    form();
  }, 'image/jpeg', .88);
}
async function save() {
  d.first = d.first.trim(); d.last = d.last.trim();
  const base = slugify(`${d.first} ${d.last}`);
  if (!d.first || !d.last || !base) return toast(T('নাম ও পদবি ইংরেজিতে লিখুন', 'Enter first name and surname in English'));
  $('save').disabled = true;
  try {
    const slug = await runTransaction(db, async t => {
      const mine = doc(db, 'portfolios', user.uid), old = await t.get(mine);
      let s = old.data()?.slug;
      if (!s) {
        for (let n = 1; ; n++) { s = n > 1 ? `${base}-${n}` : base; if (!(await t.get(doc(db, 'portfolioSlugs', s))).exists()) break; }
        t.set(doc(db, 'portfolioSlugs', s), { uid: user.uid });
      }
      t.set(mine, { ...d, slug: s, links: d.links.filter(fixUrl), videos: d.videos.filter(ytId), buttons: d.buttons.filter(b => fixUrl(b.u)), updatedAt: serverTimestamp() });
      return s;
    });
    saved = (await getDoc(doc(db, 'portfolios', user.uid))).data();
    history.replaceState(null, '', '/portfolio/' + slug);
    view(saved, true);
  } catch (e) { console.error(e); toast(T('সেভ হয়নি। ইন্টারনেট ও Firestore Rules দেখুন।', 'Not saved. Check your internet connection.')); $('save').disabled = false; }
}
async function start() {
  const path = location.pathname, slug = decodeURIComponent(path.split('/')[2] || '').toLowerCase();
  app.innerHTML = '';
  try { const c = JSON.parse(localStorage.getItem('pf:' + path)); if (c && slug) view(c, false); } catch {}
  await auth.authStateReady(); user = auth.currentUser;
  if (slug) {
    const s = await getDoc(doc(db, 'portfolioSlugs', slug));
    const p = s.exists() && await getDoc(doc(db, 'portfolios', s.data().uid));
    if (location.pathname !== path) return;
    if (p && p.exists()) return view(p.data(), user?.uid === s.data().uid);
    app.textContent = T('এই পোর্টফোলিওটি পাওয়া যায়নি।', 'This portfolio was not found.');
  } else if (user) {
    const p = await getDoc(doc(db, 'portfolios', user.uid));
    if (p.exists()) return view(p.data(), true);
    d = { first: '', last: '', job: '', bio: '', photo: '', design: 'arch', links: [''], videos: [''], shots: [], buttons: [] };
    form();
  }
}
const open_ = () => start().catch(e => { console.error(e); if (!app.children.length) app.textContent = T('লোড করা যায়নি।', 'Could not load.') + ' (' + (e.code || e.message) + ')'; });
const label = () => { const n = $('pfNavLabel'); if (n) n.textContent = T('আমার বায়ো পেজ', 'My Bio Page'); };
const meta = document.querySelector('meta[name=viewport]'), zoom = meta.content;
const prevTab = window.switchTab;
window.switchTab = (tab, ...rest) => {
  const r = prevTab(tab, ...rest), on = tab === 'portfolio';
  meta.content = on ? 'width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no' : zoom;
  if (on) open_(); else if (location.pathname.startsWith('/portfolio') || (['/blood', '/emergency'].includes(location.pathname) && location.pathname !== '/' + tab)) history.replaceState(history.state, '', '/');
  return r;
};
const prevLang = window.setLanguage;
window.setLanguage = l => { prevLang(l); label(); if (app.children.length) redraw(); };
label();
onAuthStateChanged(auth, u => { const changed = (u?.uid || null) !== (user?.uid || null); user = u; if (changed && !$('view-portfolio').classList.contains('hidden')) open_(); });
if (location.pathname.startsWith('/portfolio')) window.switchTab('portfolio');

if (['/blood', '/emergency'].includes(location.pathname)) window.switchTab(location.pathname.slice(1));
