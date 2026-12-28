(() => {
  const LIB = '/vendor/face-api.min.js';
  const MODELS = '/vendor';
  const $ = id => document.getElementById(id);
  const L = (bn, en) => document.documentElement.lang === 'en' ? en : bn;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let run = 0, stream = null, models = null;

  /* ---------- ভাষা অনুযায়ী বোতামের লেখা ---------- */
  function labels() {
    document.querySelectorAll('[data-fa-bn]').forEach(el => el.textContent = L(el.dataset.faBn, el.dataset.faEn));
  }
  new MutationObserver(labels).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  labels();

  /* ---------- অ্যানিমেটেড মুখ (SVG) ----------
     data-pose: idle, front, left, right, up, down, done, fail
     ক্যামেরার ছবি আয়নার মতো, তাই "বামে" = স্ক্রিনের বাম দিক */
  const arrow = (dir, turn, out = 0) => `<g class="f-arrow f-arrow-${dir}" transform="rotate(${turn} 80 70) translate(${-out} 0)"><path d="M24 58 12 70l12 12"/><path d="M38 58 26 70l12 12"/></g>`;
  const FACE = `<svg class="fc-face" viewBox="0 -16 160 172" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path class="f-frame" d="M36 34V26a8 8 0 0 1 8-8h8M108 18h8a8 8 0 0 1 8 8v8M124 106v8a8 8 0 0 1-8 8h-8M52 122h-8a8 8 0 0 1-8-8v-8"/>
    <g class="f-head">
      <circle class="f-skin f-ear" cx="47" cy="71" r="7"/><circle class="f-skin f-ear" cx="113" cy="71" r="7"/>
      <ellipse class="f-skin f-outline" cx="80" cy="70" rx="33" ry="40"/>
      <path class="f-hair" d="M47 66C43 38 60 26 80 26s37 12 33 40c-5-12-9-17-14-20-9 8-30 12-49 9-1 3-2 7-3 11Z"/>
      <g class="f-feat">
        <g class="f-eyes"><ellipse cx="68" cy="68" rx="4" ry="5"/><ellipse cx="92" cy="68" rx="4" ry="5"/></g>
        <path class="f-line" d="M80 71v12h-4M68 92q12 10 24 0"/>
      </g>
    </g>
    <path class="f-scan" d="M40 70h80"/>
    ${arrow('left', 0)}${arrow('up', 90, 14)}${arrow('right', 180)}${arrow('down', 270, 14)}
    <g class="f-badge f-yes"><circle cx="124" cy="112" r="15"/><path d="m117 112 5 5 9-10"/></g>
    <g class="f-badge f-no"><circle cx="124" cy="112" r="15"/><path d="m118 106 12 12M130 106l-12 12"/></g>
  </svg>`;
  // ক্যামেরার ছবি আসার আগ পর্যন্ত গোল জায়গায় এই অ্যানিমেশন থাকবে
  const WAIT = `<svg class="fc-wait" viewBox="0 0 100 100" fill="none" stroke-linecap="round" aria-hidden="true">
    <circle class="w-ring" cx="50" cy="50" r="43"/>
    <circle class="w-arc" cx="50" cy="50" r="43"/>
    <g class="w-face"><ellipse cx="50" cy="47" rx="17" ry="21"/><path d="M27 78c4-9 13-11 23-11s19 2 23 11"/><path d="M43 44v2M57 44v2M44 56q6 4 12 0"/></g>
    <path class="w-line" d="M29 47h42"/>
  </svg>`;
  const setPose = pose => { const f = $('faceModal'); if (f) f.dataset.pose = pose; };

  /* ---------- মডাল ও ক্যামেরা ---------- */
  // অ্যাপে স্ক্রিনের আলো বাড়ানো/কমানোর সংকেত (ব্রাউজারে কিছু করে না)
  const brightness = on => window.AeBrightness?.postMessage(on ? 'on' : 'off');
  function close() {
    run++;
    stream?.getTracks().forEach(t => t.stop());
    stream = null;
    brightness(false);
    $('faceModal')?.remove();
  }
  function modal(title, text, camera, buttons = [], pose = 'idle') {
    let m = $('faceModal');
    if (!m) {
      m = document.createElement('div'); m.id = 'faceModal';
      m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
      m.innerHTML = '<div class="fc-box">' + FACE + '<h3 id="faTitle"></h3><p id="faText"></p><div class="fc-cam" id="faCam"><video id="faVideo" autoplay muted playsinline></video>' + WAIT + '</div><div id="faBtns"></div></div>';
      document.body.appendChild(m);
    }
    setPose(pose);
    m.classList.toggle('lit', camera);   // ক্যামেরা চললে চারপাশ সাদা, মুখে আলো পড়ে
    brightness(camera);
    $('faCam').classList.remove('ok');
    m.classList.remove('ok');
    $('faTitle').textContent = title;
    $('faText').textContent = text;
    if (!camera) $('faCam').classList.remove('live');
    $('faCam').hidden = !camera; $('faCam').style.display = camera ? '' : 'none';
    $('faBtns').replaceChildren(...[...buttons, [L('বন্ধ করুন', 'Close'), close]].map(([label, fn, main]) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = label; b.onclick = fn;
      if (main) b.className = 'fc-main';
      return b;
    }));
  }
  const fail = (text, retry) => {
    stream?.getTracks().forEach(t => t.stop()); stream = null;
    modal(L('সম্পন্ন হয়নি', 'Not completed'), text, false, retry ? [[L('আবার চেষ্টা করুন', 'Try again'), retry, true]] : [], 'fail');
  };

  async function loadModels() {
    models ||= (async () => {
      if (!window.faceapi) await new Promise((ok, no) => {
        const s = document.createElement('script');
        s.src = LIB; s.onload = ok; s.onerror = () => { s.remove(); no(new Error('load')); };
        document.head.appendChild(s);
      });
      await Promise.all(['tinyFaceDetector', 'faceLandmark68Net', 'faceRecognitionNet'].map(n => faceapi.nets[n].loadFromUri(MODELS)));
    })().catch(e => { models = null; throw e; });
    return models;
  }

  /* ---------- স্ক্যান ---------- */
  function pose(lm) {
    const p = lm.positions;
    const mid = (a, b) => p.slice(a, b).reduce((s, q) => ({ x: s.x + q.x / (b - a), y: s.y + q.y / (b - a) }), { x: 0, y: 0 });
    const l = mid(36, 42), r = mid(42, 48), eye = Math.hypot(l.x - r.x, l.y - r.y) || 1;
    return { yaw: -(p[30].x - (l.x + r.x) / 2) / eye, pitch: (p[30].y - (l.y + r.y) / 2) / eye };
  }
  async function waitFor(id, pose_, message, test, withDescriptor) {
    setPose(pose_); // মুখটা দেখাবে কোন দিকে ফিরতে হবে
    const end = Date.now() + 25000;
    let hold = 0;
    while (Date.now() < end) {
      let task = faceapi.detectAllFaces($('faVideo'), new faceapi.TinyFaceDetectorOptions({ inputSize: 320 })).withFaceLandmarks();
      if (withDescriptor) task = task.withFaceDescriptors();
      const faces = await task;
      if (id !== run) throw new Error('cancel');
      const ok = faces.length === 1 && test(pose(faces[0].landmarks));
      $('faText').textContent = faces.length > 1 ? L('ফ্রেমে শুধু একজন থাকুন', 'Only one person in frame') : message;
      $('faCam').classList.toggle('ok', ok);
      $('faceModal').classList.toggle('ok', ok);
      hold = ok ? hold + 1 : 0;
      if (hold >= 3) return faces[0];
      await sleep(150);
    }
    throw new Error('timeout');
  }
  // সোজা তাকানো → মাথা ঘোরানো → আবার সোজা (স্থির ছবি ঠেকানোর সাধারণ ব্যবস্থা)
  async function scan(dirs) {
    const id = ++run;
    modal(L('প্রস্তুত হচ্ছে…', 'Preparing…'), L('ক্যামেরার অনুমতি দিন', 'Allow camera access'), true);
    $('faCam').classList.remove('live');
    // ক্যামেরা ও মুখ চেনার ফাইল একসাথে লোড হয়, তাই ছবি আগে দেখা যায়
    const ready = loadModels();
    ready.catch(() => {});   // নিচে await করার সময় ভুল ধরা হবে
    const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
    if (id !== run) { s.getTracks().forEach(t => t.stop()); throw new Error('cancel'); }
    stream = s;
    const video = $('faVideo'), cam = $('faCam');
    video.addEventListener('playing', () => cam.classList.add('live'), { once: true });
    video.srcObject = s;
    await video.play();
    $('faTitle').textContent = L('মুখ স্ক্যান', 'Face scan');
    $('faText').textContent = L('একটু অপেক্ষা করুন…', 'Just a moment…');
    await ready;
    if (id !== run) throw new Error('cancel');
    const front = L('সোজা ক্যামেরার দিকে তাকান', 'Look straight at the camera');
    const straight = q => Math.abs(q.yaw) < 0.18;
    const first = await waitFor(id, 'front', front, straight, true);
    const base = pose(first.landmarks);
    const moves = {
      up: [L('মাথা একটু উপরে তুলুন', 'Tilt your head up'), q => base.pitch - q.pitch > 0.14],
      down: [L('মাথা একটু নিচে নামান', 'Tilt your head down'), q => q.pitch - base.pitch > 0.14],
      left: [L('মাথা বামে ঘোরান', 'Turn your head left'), q => base.yaw - q.yaw > 0.25],
      right: [L('মাথা ডানে ঘোরান', 'Turn your head right'), q => q.yaw - base.yaw > 0.25],
    };
    for (const d of dirs) await waitFor(id, d, ...moves[d]);
    const last = await waitFor(id, 'front', front, straight, true);
    if (faceapi.euclideanDistance(first.descriptor, last.descriptor) > 0.5) throw new Error('changed');
    s.getTracks().forEach(t => t.stop()); stream = null;
    modal(L('যাচাই করা হচ্ছে…', 'Verifying…'), L('একটু অপেক্ষা করুন', 'Please wait'), false);
    return Array.from(first.descriptor, (v, i) => (v + last.descriptor[i]) / 2);
  }
  const scanError = (e, retry) => {
    if (e.message === 'cancel') return;
    fail(e.name === 'NotAllowedError' ? L('ব্রাউজার বা অ্যাপের সেটিংস থেকে ক্যামেরার অনুমতি দিন।', 'Allow camera access in your browser or app settings.')
      : L('স্ক্যান হয়নি। আলো ও ইন্টারনেট দেখে আবার চেষ্টা করুন।', 'Scan failed. Check light and internet, then retry.') + ` [${e.name}: ${e.message || e.type || ''}]`, retry);
  };

  async function api(body, withAuth) {
    const headers = { 'Content-Type': 'application/json' };
    if (withAuth) headers.Authorization = 'Bearer ' + await window.aeFaceAuth.idToken();
    const res = await fetch('/api/face', { method: 'POST', headers, body: JSON.stringify(body) });
    return { ok: res.ok, status: res.status, data: await res.json().catch(() => ({})) };
  }

  /* ---------- লগইন পেজ ---------- */
  async function login() {
    const input = $('loginIdentifier'), email = input.value.trim();
    if (!email || !input.checkValidity()) {
      modal(L('আগে ইমেইল লিখুন', 'Enter your email first'), L('ইমেইল বক্সে আপনার ইমেইল লিখে আবার ফেস লগইনে চাপ দিন।', 'Type your email, then tap Face Login again.'), false);
      return;
    }
    const dirs = ['up', 'down', 'left', 'right'];
    try {
      const descriptor = await scan([dirs[Math.floor(Math.random() * 4)]]);
      const id = run;
      const { ok, status, data } = await api({ action: 'login', email, descriptor });
      if (id !== run) return;
      if (ok) {
        sessionStorage.setItem('amar-welcome-pending', 'login');
        await window.aeFaceAuth.signIn(data.token);
        return close();
      }
      if (data.code === 'locked') return fail(L('ফেস লগইন বন্ধ আছে। আবার চালু হবে: ', 'Face Login is locked until: ') + new Date(data.until).toLocaleString(L('bn-BD', 'en-GB')) + L('। অন্য উপায়ে লগইন করুন।', '. Use another sign-in method.'));
      if (data.code === 'no-match') return fail(L(`মুখ মেলেনি। আরও ${data.left} বার ব্যর্থ হলে ৭২ ঘণ্টা বন্ধ থাকবে।`, `Face not matched. ${data.left} more failure(s) will lock it for 72 hours.`), login);
      fail(L('সার্ভারে সমস্যা। অন্য উপায়ে লগইন করুন।', 'Server error. Use another sign-in method.') + ` [HTTP ${status}]`);
    } catch (e) { scanError(e, login); }
  }

  /* ---------- সেটিংস: সম্পূর্ণ পেজ ---------- */
  const icon = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    back: icon('<path d="m15 18-6-6 6-6"/>'),
    trash: icon('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
    plus: icon('<path d="M12 5v14M5 12h14"/>'),
    next: icon('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    face: icon('<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M9 9v1M15 9v1M9 15q3 2 6 0"/>'),
    sun: icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.500 17.500 19 19M19 5l-1.500 1.500M6.500 17.500 5 19"/>'),
    camera: icon('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>'),
    glasses: icon('<circle cx="7" cy="14" r="3.500"/><circle cx="17" cy="14" r="3.500"/><path d="M10.500 14h3M3.500 14 5 7M20.500 14 19 7M3 3l18 18"/>'),
    one: icon('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>'),
    lock: icon('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
    warn: icon('<path d="M12 4 2 20h20zM12 10v4M12 17v.1"/>'),
  };
  const bnNum = n => L(n.toLocaleString('bn-BD'), String(n));
  let state = null, view = '', visit = 0, lastScroll = 0;

  function render(next) {
    const page = $('facePage');
    if (!page) return;
    view = next;
    const has = !!state?.faces.length;
    const body = page.querySelector('.fp-body');
    const sw = page.querySelector('.fp-switch');
    sw.hidden = !(view === 'list' && has);
    sw.querySelector('input').checked = !!state?.enabled;
    page.querySelector('.fp-add').hidden = view !== 'list';

    if (view === 'loading') body.innerHTML = `<div class="fp-center"><div class="fp-spin"></div><p>${L('অপেক্ষা করুন…', 'Please wait…')}</p></div>`;
    if (view === 'error') {
      body.innerHTML = `<div class="fp-center"><p>${L('সার্ভারে সংযোগ হয়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।', 'Could not reach the server. Check your internet and retry.')}</p><button type="button" class="fp-primary">${L('আবার চেষ্টা করুন', 'Try again')}</button></div>`;
      body.querySelector('button').onclick = refresh;
    }
    if (view === 'empty') {
      body.innerHTML = `<div class="fp-center"><div class="fp-hero">${I.face}</div><h3>${L('কোনো মুখমণ্ডল সেটআপ নেই', 'No face is set up')}</h3><p>${L('মুখ দেখিয়ে সহজে লগইন করতে সেটআপ করুন।', 'Set it up to sign in with your face.')}</p><button type="button" class="fp-primary">${L('সেটআপ শুরু করুন', 'Start setup')} ${I.next}</button></div>`;
      body.querySelector('button').onclick = () => render('guide');
    }
    if (view === 'guide') {
      loadModels().catch(() => {});   // নির্দেশনা পড়ার ফাঁকে আগেই লোড হয়ে থাকবে
      const tips = [
        [I.sun, L('উজ্জ্বল আলোতে থাকুন, পেছনে কড়া আলো রাখবেন না।', 'Stay in bright light, with no strong light behind you.')],
        [I.camera, L('ক্যামেরার লেন্স মুছে পরিষ্কার করুন।', 'Wipe the camera lens clean.')],
        [I.glasses, L('মাস্ক, সানগ্লাস বা টুপি খুলে রাখুন।', 'Remove mask, sunglasses or cap.')],
        [I.one, L('ফোন চোখ বরাবর ধরুন, ফ্রেমে শুধু একজন থাকবেন।', 'Hold the phone at eye level. Only one person in frame.')],
        [I.lock, L('ভিডিও ফোনেই পরীক্ষা হয়, কোনো ছবি বা ভিডিও সেভ হয় না। মুখের বৈশিষ্ট্যের ১২৮টি সংখ্যা আমাদের সার্ভারে থাকে, যা যেকোনো সময় মুছতে পারবেন।', 'Video is checked on your phone; no photo or video is saved. 128 numbers describing the face are stored on our server, and you can delete them any time.')],
        [I.warn, L('যার মুখ যোগ করবেন, সে আপনার ইমেইল দিয়ে আপনার অ্যাকাউন্টে ঢুকতে পারবে।', 'Anyone whose face you add can sign in to your account with your email.')],
      ];
      body.innerHTML = `<h3>${L('স্ক্যানের আগে দেখে নিন', 'Before you scan')}</h3><ul class="fp-tips">${tips.map(([i, t]) => `<li>${i}<span>${t}</span></li>`).join('')}</ul><button type="button" class="fp-primary">${L('সম্মতি দিচ্ছি', 'I agree')}</button>`;
      body.querySelector('button').onclick = save;
    }
    if (view === 'list') {
      body.innerHTML = `<p class="fp-state">${state.enabled ? L('ফেস লগইন চালু আছে', 'Face Login is on') : L('ফেস লগইন বন্ধ আছে', 'Face Login is off')}</p><ul class="fp-list">${state.faces.map((f, i) => `<li>${I.face}<span>${L('মুখমণ্ডল', 'Face')} ${bnNum(i + 1)}</span><button type="button" data-i="${i}" aria-label="${L('মুছুন', 'Delete')}">${I.trash}</button></li>`).join('')}</ul>`;
      body.querySelectorAll('[data-i]').forEach(b => b.onclick = () => confirmDelete(+b.dataset.i));
    }
  }

  async function refresh() {
    const v = visit;
    render('loading');
    try {
      const { ok, data } = await api({ action: 'status' }, true);
      if (v !== visit) return;
      if (!ok || !Array.isArray(data.faces)) return render('error');
      state = data;
      render(data.faces.length ? 'list' : 'empty');
    } catch { if (v === visit) render('error'); }
  }

  async function change(body) {
    const v = visit;
    const page = $('facePage');
    page.classList.add('busy');
    try {
      const { ok, data } = await api(body, true);
      if (v !== visit) return;
      if (!ok) throw new Error('server');
      state = data;
      render(data.faces.length ? 'list' : 'empty');
    } catch {
      if (v !== visit) return;
      render('list');
      modal(L('সম্পন্ন হয়নি', 'Not completed'), L('ইন্টারনেট দেখে আবার চেষ্টা করুন।', 'Check your internet and try again.'), false, [], 'fail');
    } finally { page.classList.remove('busy'); }
  }

  /* লগ আউটের মতো সতর্কতা পপআপ */
  const closeConfirm = () => $('faceConfirm')?.remove();
  function confirmDelete(i) {
    closeConfirm();
    const face = state.faces[i];
    const ov = document.createElement('div');
    ov.id = 'faceConfirm'; ov.className = 'ae-logout-overlay is-open';
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = `<div class="ae-logout-box"><h2 class="ae-logout-title">${L(`মুখমণ্ডল ${bnNum(i + 1)} মুছে ফেলতে চান?`, `Delete Face ${i + 1}?`)}</h2><div class="ae-logout-actions"><button type="button" class="ae-logout-btn ae-logout-cancel">${L('বাতিল', 'CANCEL')}</button><button type="button" class="ae-logout-btn ae-logout-ok">${L('মুছুন', 'DELETE')}</button></div></div>`;
    document.body.appendChild(ov);
    requestAnimationFrame(() => ov.classList.add('is-visible'));
    ov.onclick = e => { if (e.target === ov) closeConfirm(); };
    ov.querySelector('.ae-logout-cancel').onclick = closeConfirm;
    ov.querySelector('.ae-logout-ok').onclick = () => { closeConfirm(); change({ action: 'delete', id: face.id }); };
    ov.querySelector('.ae-logout-cancel').focus();
  }

  /* উপরের হেডার ও নিচের নেভিগেশন বার খোলা রেখে মাঝখানে পেজ বসানো */
  function fit() {
    const page = $('facePage');
    if (!page) return;
    const head = document.querySelector('.top-app-bar')?.getBoundingClientRect();
    const nav = $('bottomNav')?.offsetHeight || 0;   // সরে থাকলেও আসল উচ্চতা পাওয়া যায়
    page.style.top = Math.max(0, head?.bottom || 0) + 'px';
    page.style.setProperty('--nav', nav + 'px');
  }
  addEventListener('resize', fit);
  // হেডার বা নিচের বারে চাপ দিলে পেজটি আগে বন্ধ হবে, তারপর সেই বাটনের কাজ হবে
  document.addEventListener('click', e => {
    if ($('facePage') && e.target.closest?.('.top-app-bar, #bottomNav')) closePage();
  }, true);

  function closePage() {
    visit++;
    close(); closeConfirm();
    if (!$('facePage')) return;
    $('facePage').remove();
    document.body.style.overflow = '';
    scrollTo({ top: lastScroll, behavior: 'instant' });
  }
  /* ব্যাক: পপআপ → নির্দেশনা → পেজ */
  function back() {
    if ($('faceConfirm')) return closeConfirm();
    if ($('faceModal')) return close();
    if (view === 'guide') return render(state?.faces.length ? 'list' : 'empty');
    closePage();
  }

  function settings() {
    closePage();
    state = null;
    const page = document.createElement('div');
    page.id = 'facePage';
    page.innerHTML = `<header><button type="button" class="fp-back" aria-label="${L('ফিরে যান', 'Back')}">${I.back}</button><h2>${L('ফেস দিয়ে দ্রুত লগইন', 'Face Quick Login')}</h2><label class="fp-switch" hidden><input type="checkbox" role="switch" aria-label="${L('ফেস লগইন চালু বা বন্ধ', 'Turn Face Login on or off')}"><i></i></label></header><div class="fp-body"></div><button type="button" class="fp-add" hidden aria-label="${L('আরও মুখমণ্ডল যোগ করুন', 'Add another face')}">${I.plus}</button>`;
    document.body.appendChild(page);
    lastScroll = scrollY;
    scrollTo({ top: 0, behavior: 'instant' });   // হেডার যেন চোখের সামনে থাকে
    document.body.style.overflow = 'hidden';
    $('bottomNav')?.classList.remove('nav-hidden');
    fit();
    page.querySelector('.fp-back').onclick = back;
    page.querySelector('.fp-add').onclick = () => render('guide');
    page.querySelector('.fp-switch input').onchange = e => change({ action: 'toggle', enabled: e.target.checked });
    refresh();
  }

  async function save() {
    const v = visit;
    try {
      const descriptor = await scan(['up', 'down', 'left', 'right']);
      const id = run;
      const { ok, data } = await api({ action: 'enroll', descriptor }, true);
      if (v !== visit) return;                 // পেজ বন্ধ করা হয়েছে
      if (ok) {
        state = data;
        render('list');
        if (id !== run) return;                // স্ক্যান বক্স আগেই বন্ধ করা হয়েছে
        return modal(L('যোগ হয়েছে ✓', 'Saved ✓'), L('মুখমণ্ডল যোগ হয়েছে।', 'The face has been added.'), false, [], 'done');
      }
      if (id !== run) return;
      const why = {
        duplicate: L('এই মুখমণ্ডল আগেই যোগ করা আছে।', 'This face is already added.'),
        relogin: L('নিরাপত্তার জন্য লগআউট করে আবার লগইন করুন, তারপর ১০ মিনিটের মধ্যে যোগ করুন।', 'For security, sign out, sign in again, then add within 10 minutes.'),
        admin: L('অ্যাডমিন অ্যাকাউন্টে ফেস লগইন বন্ধ রাখা হয়েছে।', 'Face Login is disabled for admin accounts.'),
        'no-email': L('আপনার অ্যাকাউন্টে কোনো ইমেইল নেই।', 'Your account has no email.'),
      };
      fail(why[data.code] || L('সেভ করা যায়নি।', 'Could not save.'));
    } catch (e) { scanError(e, save); }
  }

  window.openFaceLogin = login;
  window.openFaceSettings = settings;
  window.aeFaceBack = back;            // ফোনের ব্যাক বাটন (script.js)
  window.aeFaceClose = closePage;
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && ($('faceModal') || $('facePage'))) back(); });
})();
