/* ছবি যাচাই (১৮+ ও গালি) — সম্পূর্ণ ব্রাউজারে চলে, কোনো UI/ডিজাইন যোগ করে না।
   সব <input type="file" accept="image/..."> এর change ইভেন্ট আগে এখানে আসে;
   ছবি ঠিক থাকলে তবেই ওয়েবসাইটের আগের কোড সেটি পায়। */
(() => {
  const BASE = '/moderation/';
  const MSG = {
    bad:   { bn: 'এই ছবিটি আমাদের ওয়েবসাইটের নীতিমালা অনুসরণ করছে না।', en: "This image doesn't follow our website policy." },
    wait:  { bn: 'ছবি যাচাই হচ্ছে, একটু অপেক্ষা করুন…', en: 'Checking the image, please wait…' },
    error: { bn: 'ছবিটি যাচাই করা যায়নি, আবার চেষ্টা করুন।', en: "Couldn't check the image. Please try again." }
  };
  // গালির তালিকা — প্রয়োজনে এখানে শব্দ যোগ/বাদ দিন (পুরো শব্দ মিললে ধরা হয়)
  const BAD_WORDS = new Set((
    'চুদি চুদা চোদা চুদ চোদন চুদির চুদানি মাদারচোদ মাদারচুদ বোকাচোদা বাঞ্চোদ বাইনচোদ খানকি খানকী খানকির মাগী মাগি মাগির বেশ্যা ভোদা গুদ বাড়া ধোন লেওড়া ল্যাওড়া শাউয়া হাউয়া ' +
    'chudi chuda choda chod madarchod madarchud bokachoda banchod bainchod khanki khankir magi magir voda bhoda lawra laura shawa ' +
    'fuck fucker fucking motherfucker bitch bastard asshole dick pussy cunt slut whore porn xxx nude'
  ).normalize('NFC').split(/\s+/));

  const say = key => {
    let lang = 'bn';
    try { lang = localStorage.getItem('amar-elaka-lang') || 'bn'; } catch (e) {}
    const text = MSG[key][lang === 'en' ? 'en' : 'bn'];
    if (window.showToast) window.showToast(text, key === 'wait' ? 'loader' : 'circle-x', key === 'wait' ? 'text-violet-400' : 'text-rose-400');
    else alert(text);
  };

  const scripts = {};
  const load = file => scripts[file] ||= new Promise((ok, fail) => {
    const s = document.createElement('script');
    s.src = BASE + file;
    s.onload = ok;
    s.onerror = () => { delete scripts[file]; s.remove(); fail(new Error(file)); };
    document.head.appendChild(s);
  });

  let nsfw, ocr;
  const getNsfw = () => nsfw ||= (async () => {
    await load('model.min.js');
    await load('group1-shard1of1.min.js');
    await load('nsfwjs.min.js');
    return window.nsfwjs.load('MobileNetV2');
  })().catch(e => { nsfw = null; throw e; });

  const getOcr = () => ocr ||= (async () => {
    await load('tesseract.min.js');
    const abs = location.origin + BASE;
    return window.Tesseract.createWorker(['ben', 'eng'], 1, {
      workerPath: abs + 'worker.min.js', corePath: abs + 'core', langPath: abs + 'lang'
    });
  })().catch(e => { ocr = null; throw e; });

  const toCanvas = file => new Promise((ok, fail) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 1200 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.naturalWidth * k));
      c.height = Math.max(1, Math.round(img.naturalHeight * k));
      const x = c.getContext('2d');
      x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
      x.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); ok(c);
    };
    img.onerror = () => { URL.revokeObjectURL(url); fail(new Error('decode')); };
    img.src = url;
  });

  const hasBadWord = text => text.normalize('NFC').toLowerCase()
    .split(/[^\p{L}\p{M}]+/u).some(w => BAD_WORDS.has(w));

  const within = (promise, ms) => Promise.race([promise, new Promise((_, no) => setTimeout(() => no(new Error('timeout')), ms))]);

  async function isAllowed(file) {
    const canvas = await toCanvas(file);
    const model = await within(getNsfw(), 60000);
    const p = Object.fromEntries((await model.classify(canvas)).map(r => [r.className, r.probability]));
    if ((p.Porn || 0) + (p.Hentai || 0) >= 0.6 || (p.Sexy || 0) >= 0.9) return false;
    // লেখা পড়া ব্যর্থ বা ধীর হলে ১৮+ যাচাইয়ের ফলই গ্রহণ করা হয়
    try {
      const { data } = await within(getOcr().then(w => w.recognize(canvas)), 30000);
      if (hasBadWord(data.text)) return false;
    } catch (e) { console.warn('OCR skipped:', e.message); }
    return true;
  }
  window.aeIsImageAllowed = isAllowed;

  const passed = new WeakSet(), latest = new WeakMap();
  let pending = 0;

  window.addEventListener('change', async e => {
    const input = e.target;
    if (!input || input.type !== 'file' || !String(input.accept).includes('image')) return;
    if (passed.delete(input)) return;           // যাচাই হয়ে গেছে, আগের কোডে যেতে দিন
    const files = [...input.files];
    const ticket = {};
    latest.set(input, ticket);
    if (!files.length) return;
    e.stopImmediatePropagation();

    pending++;
    const slow = setTimeout(() => say('wait'), 800);
    const good = [];
    let problem = null;
    try {
      for (const file of files) {
        try { (await isAllowed(file)) ? good.push(file) : (problem = 'bad'); }
        catch (err) { console.warn('Image check failed:', err.message); problem ||= 'error'; }
      }
    } finally { clearTimeout(slow); pending--; }

    if (latest.get(input) !== ticket) return;   // এর মধ্যে অন্য ছবি বাছা হয়েছে
    if (problem) say(problem);
    if (!good.length) { input.value = ''; return; }
    if (good.length !== files.length) {
      const dt = new DataTransfer();
      good.forEach(f => dt.items.add(f));
      input.files = dt.files;
    }
    passed.add(input);
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, true);

  // যাচাই শেষ হওয়ার আগে জমা/সেভ হলে ছবি বাদ পড়ে যেত, তাই সাময়িকভাবে আটকানো
  const hold = e => {
    if (!pending) return;
    if (e.type === 'click' && !e.target.closest?.('#save, [data-act="dlpdf"], [data-act="dljpg"], button[type="submit"]')) return;
    e.preventDefault(); e.stopImmediatePropagation(); say('wait');
  };
  window.addEventListener('submit', hold, true);
  window.addEventListener('click', hold, true);
})();
