import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, doc, getDoc, runTransaction, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const fb = initializeApp({ apiKey: "AIzaSyCQUjnlabQIa7kAaNnDaYvjyAf9eY_yoRo", authDomain: "amaralakas.firebaseapp.com", projectId: "amaralakas", appId: "1:84410073493:web:cf26a68ff4073748fe369c" });
const auth = getAuth(fb), db = getFirestore(fb);
const app = document.getElementById('app'), $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const DESIGNS = { arch: 'আর্চ', cover: 'ম্যাগাজিন কভার', stack: 'ফটো স্ট্যাক', wave: 'ওয়েভ', glass: 'গ্লাস' };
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

function card(p) {
  const name = esc(`${p.first} ${p.last}`);
  return `<article class="card ${DESIGNS[p.design] ? p.design : 'arch'}"><header>${p.photo ? `<img class="photo" src="${esc(p.photo)}" alt="${name}">` : ''}<h1>${name}</h1><p class="job">${esc(p.job)}</p></header>
  <nav class="icons">${p.links.map(l => fixUrl(l) && `<a href="${esc(fixUrl(l))}" target="_blank" rel="noopener nofollow" aria-label="${esc(l)}">${icon(l)}</a>`).join('')}</nav>
  <p class="bio">${esc(p.bio)}</p>${p.videos.map(ytId).filter(Boolean).map(id => `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="YouTube" allowfullscreen></iframe>`).join('')}
  <div class="shots">${p.shots.map(s => `<img src="${esc(s)}" alt="স্ক্রিনশট" loading="lazy">`).join('')}</div></article>`;
}
function view(p, owner, preview) {
  app.innerHTML = `<div class="bar"><a class="btn" href="/" aria-label="হোম"><i class="fa-solid fa-house"></i></a><span>${preview ? '<button id="back">ফিরে যান</button>' : `<button id="copy" aria-label="লিংক কপি"><i class="fa-solid fa-copy"></i></button> ${owner ? '<button id="edit" aria-label="সম্পাদনা"><i class="fa-solid fa-pencil"></i></button>' : ''}`}</span></div>${card(p)}`;
  if (preview) $('back').onclick = form;
  else {
    $('copy').onclick = () => { const link = `${location.origin}/portfolio/${p.slug}`; navigator.clipboard.writeText(link).then(() => alert('লিংক কপি হয়েছে'), () => prompt('লিংকটি কপি করুন', link)); };
    if (owner) $('edit').onclick = () => { d = structuredClone(p); form(); };
  }
}
async function upload(blob) {
  const fd = new FormData(); fd.append('file', blob); fd.append('upload_preset', 'amar_elaka_preset');
  const r = await fetch('https://api.cloudinary.com/v1_1/y2k19sbu/image/upload', { method: 'POST', body: fd });
  if (!r.ok) throw new Error('ছবি আপলোড ব্যর্থ');
  return (await r.json()).secure_url;
}
function form() {
  const field = (k, t) => `<label for="${k}">${t}</label><input id="${k}" value="${esc(d[k])}" maxlength="60">`;
  const rows = (k, t, ph) => `<label>${t}</label>${d[k].map((v, i) => `<div class="row">${k === 'links' ? `<span id="ic${i}">${icon(v)}</span>` : ''}<input data-k="${k}" data-i="${i}" value="${esc(v)}" placeholder="${ph}"><button data-del="${k}" data-i="${i}" aria-label="মুছুন">✕</button></div>`).join('')}<button data-add="${k}">+ যোগ করুন</button>`;
  app.innerHTML = `<div class="bar"><a class="btn" href="/">হোম</a><button id="preview">প্রিভিউ</button></div><h2>আমার ওয়েবসাইট (পোর্টফোলিও)</h2><p>এখানে দেওয়া তথ্য লিংক থাকলে যে কেউ দেখতে পারবে।</p>
  ${field('first', 'নাম (ইংরেজিতে)')}${field('last', 'পদবি (ইংরেজিতে)')}${field('job', 'মূল পেশা')}
  <label for="design">ডিজাইন</label><select id="design">${Object.entries(DESIGNS).map(([k, v]) => `<option value="${k}" ${k === d.design ? 'selected' : ''}>${v}</option>`).join('')}</select>
  <label for="pic">প্রোফাইল ছবি</label><input type="file" id="pic" accept="image/*"><div class="thumbs">${d.photo ? `<img src="${esc(d.photo)}" alt="">` : ''}</div>
  <label for="bio">বিস্তারিত বায়ো</label><textarea id="bio" rows="6" maxlength="2000">${esc(d.bio)}</textarea>
  ${rows('links', 'সোশ্যাল মিডিয়া ও ওয়েবসাইট লিংক', 'instagram.com/username')}${rows('videos', 'YouTube ভিডিও', 'https://youtu.be/...')}
  <label for="shot">স্ক্রিনশট (সর্বোচ্চ ৬টি)</label><input type="file" id="shot" accept="image/*" multiple><div class="thumbs">${d.shots.map((s, i) => `<button data-del="shots" data-i="${i}" aria-label="মুছুন"><img src="${esc(s)}" alt=""> ✕</button>`).join('')}</div>
  <button class="primary" id="save">সেভ করুন</button>`;
  app.querySelectorAll('#first,#last,#job,#bio,#design').forEach(el => el.oninput = () => d[el.id] = el.value);
  app.querySelectorAll('[data-k]').forEach(el => el.oninput = () => { const { k, i } = el.dataset; d[k][i] = el.value; if (k === 'links') $('ic' + i).innerHTML = icon(el.value); });
  app.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { const a = d[b.dataset.add]; if (a.length < (b.dataset.add === 'links' ? 12 : 4)) a.push(''); form(); });
  app.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { d[b.dataset.del].splice(b.dataset.i, 1); form(); });
  $('preview').onclick = () => view(d, false, true);
  $('pic').onchange = e => e.target.files[0] && crop(e.target.files[0]);
  $('shot').onchange = async e => {
    const files = [...e.target.files].slice(0, 6 - d.shots.length).filter(f => f.size <= 5e6);
    $('save').disabled = true; $('save').textContent = 'আপলোড হচ্ছে…';
    try { for (const f of files) d.shots.push(await upload(f)); } catch (err) { alert(err.message); }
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
    try { d.photo = await upload(blob); } catch (err) { alert(err.message); }
    form();
  }, 'image/jpeg', .88);
}
async function save() {
  d.first = d.first.trim(); d.last = d.last.trim();
  const base = slugify(`${d.first} ${d.last}`);
  if (!d.first || !d.last || !base) return alert('নাম ও পদবি ইংরেজিতে লিখুন');
  $('save').disabled = true;
  try {
    const slug = await runTransaction(db, async t => {
      const mine = doc(db, 'portfolios', user.uid), old = await t.get(mine);
      let s = old.data()?.slug;
      if (!s) {
        for (let n = 1; ; n++) { s = n > 1 ? `${base}-${n}` : base; if (!(await t.get(doc(db, 'portfolioSlugs', s))).exists()) break; }
        t.set(doc(db, 'portfolioSlugs', s), { uid: user.uid });
      }
      t.set(mine, { ...d, slug: s, links: d.links.filter(fixUrl), videos: d.videos.filter(ytId), updatedAt: serverTimestamp() });
      return s;
    });
    saved = (await getDoc(doc(db, 'portfolios', user.uid))).data();
    history.replaceState(null, '', '/portfolio/' + slug);
    view(saved, true);
  } catch (e) { console.error(e); alert('সেভ হয়নি। ইন্টারনেট ও Firestore Rules দেখুন।'); $('save').disabled = false; }
}
async function start() {
  const slug = decodeURIComponent(location.pathname.split('/')[2] || '').toLowerCase();
  if (slug) {
    const s = await getDoc(doc(db, 'portfolioSlugs', slug));
    const p = s.exists() && await getDoc(doc(db, 'portfolios', s.data().uid));
    if (p && p.exists()) return view(p.data(), user?.uid === s.data().uid);
    app.innerHTML = '<p>এই পোর্টফোলিওটি পাওয়া যায়নি। <a class="btn" href="/">হোম</a></p>';
  } else if (!user) {
    app.innerHTML = '<p>পোর্টফোলিও তৈরি বা সম্পাদনা করতে আগে লগইন করুন।</p><a class="btn" href="/">লগইন করতে যান</a>';
  } else {
    const p = await getDoc(doc(db, 'portfolios', user.uid));
    if (p.exists()) return view(p.data(), true);
    d = { first: '', last: '', job: '', bio: '', photo: '', design: 'arch', links: [''], videos: [''], shots: [] };
    form();
  }
}
const stop = onAuthStateChanged(auth, u => { user = u; stop(); start().catch(e => { console.error(e); app.textContent = 'লোড করা যায়নি। আবার চেষ্টা করুন। (' + (e.code || e.message) + ')'; }); });
