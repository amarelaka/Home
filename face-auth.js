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

  /* ---------- মডাল ও ক্যামেরা ---------- */
  function close() {
    run++;
    stream?.getTracks().forEach(t => t.stop());
    stream = null;
    $('faceModal')?.remove();
  }
  function modal(title, text, camera, buttons = []) {
    let m = $('faceModal');
    if (!m) {
      m = document.createElement('div'); m.id = 'faceModal';
      m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
      m.innerHTML = '<div class="fc-box"><svg class="fc-logo" viewBox="0 0 64 64" fill="none" stroke="#a78bfa" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18V12a6 6 0 0 1 6-6h6M46 6h6a6 6 0 0 1 6 6v6M58 46v6a6 6 0 0 1-6 6h-6M18 58h-6a6 6 0 0 1-6-6v-6"/><path d="M22 24v4M42 24v4M32 24v12h-3M22 43q10 8 20 0" stroke="#fff"/></svg><h3 id="faTitle"></h3><p id="faText"></p><div class="fc-cam" id="faCam"><video id="faVideo" autoplay muted playsinline></video></div><div id="faBtns"></div></div>';
      document.body.appendChild(m);
    }
    $('faTitle').textContent = title;
    $('faText').textContent = text;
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
    modal(L('সম্পন্ন হয়নি', 'Not completed'), text, false, retry ? [[L('আবার চেষ্টা করুন', 'Try again'), retry, true]] : []);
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
  async function waitFor(id, message, test, withDescriptor) {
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
    await loadModels();
    const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
    if (id !== run) { s.getTracks().forEach(t => t.stop()); throw new Error('cancel'); }
    stream = s;
    $('faVideo').srcObject = s;
    await $('faVideo').play();
    $('faTitle').textContent = L('মুখ স্ক্যান', 'Face scan');
    const front = L('সোজা ক্যামেরার দিকে তাকান', 'Look straight at the camera');
    const straight = q => Math.abs(q.yaw) < 0.18;
    const first = await waitFor(id, front, straight, true);
    const base = pose(first.landmarks);
    const moves = {
      up: [L('মাথা একটু উপরে তুলুন', 'Tilt your head up'), q => base.pitch - q.pitch > 0.14],
      down: [L('মাথা একটু নিচে নামান', 'Tilt your head down'), q => q.pitch - base.pitch > 0.14],
      left: [L('মাথা বামে ঘোরান', 'Turn your head left'), q => base.yaw - q.yaw > 0.25],
      right: [L('মাথা ডানে ঘোরান', 'Turn your head right'), q => q.yaw - base.yaw > 0.25],
    };
    for (const d of dirs) await waitFor(id, ...moves[d]);
    const last = await waitFor(id, front, straight, true);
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

  /* ---------- সেটিংস ---------- */
  async function save() {
    try {
      const descriptor = await scan(['up', 'down', 'left', 'right']);
      const { ok, data } = await api({ action: 'enroll', descriptor }, true);
      if (ok) return modal(L('চালু হয়েছে ✓', 'Enabled ✓'), L('এখন থেকে ইমেইল লিখে মুখ দিয়ে লগইন করতে পারবেন।', 'You can now sign in with your email and face.'), false);
      const why = {
        relogin: L('নিরাপত্তার জন্য লগআউট করে আবার লগইন করুন, তারপর ১০ মিনিটের মধ্যে চালু করুন।', 'For security, sign out, sign in again, then enable within 10 minutes.'),
        admin: L('অ্যাডমিন অ্যাকাউন্টে ফেস লগইন বন্ধ রাখা হয়েছে।', 'Face Login is disabled for admin accounts.'),
        'no-email': L('আপনার অ্যাকাউন্টে কোনো ইমেইল নেই।', 'Your account has no email.'),
      };
      fail(why[data.code] || L('সেভ করা যায়নি।', 'Could not save.'));
    } catch (e) { scanError(e, save); }
  }
  async function settings() {
    try {
      modal(L('ফেস দিয়ে দ্রুত লগইন', 'Face Quick Login'), L('অপেক্ষা করুন…', 'Please wait…'), false);
      const id = run;
      const { ok, status, data } = await api({ action: 'status' }, true);
      if (id !== run || !$('faceModal')) return;
      if (!ok) return fail(L('সার্ভারে সংযোগ হয়নি।', 'Could not reach the server.') + ` [HTTP ${status}]`, settings);
      const consent = L('আপনার ছবি বা ভিডিও সেভ হবে না। মুখের বৈশিষ্ট্যের ১২৮টি সংখ্যা আমাদের সার্ভারে থাকবে, যা যেকোনো সময় মুছতে পারবেন।', 'No photo or video is saved. 128 numbers describing your face are stored on our server; you can delete them any time.');
      const buttons = [[data.enabled ? L('নতুন করে স্ক্যান করুন', 'Scan again') : L('আমি রাজি, চালু করুন', 'I agree, enable'), save, true]];
      if (data.enabled) buttons.push([L('বন্ধ করুন ও ডেটা মুছুন', 'Turn off and delete data'), async () => {
        const r = await api({ action: 'delete' }, true);
        r.ok ? modal(L('মুছে ফেলা হয়েছে', 'Deleted'), L('ফেস লগইন বন্ধ হয়েছে।', 'Face Login is off.'), false) : fail(L('মোছা যায়নি।', 'Could not delete.'));
      }]);
      modal(L('ফেস দিয়ে দ্রুত লগইন', 'Face Quick Login'), consent, false, buttons);
    } catch { fail(L('ইন্টারনেট সংযোগ দেখুন।', 'Check your internet connection.'), settings); }
  }

  window.openFaceLogin = login;
  window.openFaceSettings = settings;
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('faceModal')) close(); });
})();
