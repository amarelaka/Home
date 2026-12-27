// Face Login API (Vercel Function). Env: FIREBASE_SERVICE_ACCOUNT = service account JSON
const { initializeApp, getApps, cert } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore, FieldValue, Timestamp } = require('firebase-admin/firestore');
const { createHash } = require('crypto');

const SUPER_ADMIN = 'U8bI2cplhCPHoLye0t5pciMVFGv2';
const THRESHOLD = 0.5;             // কম মানে বেশি কড়া
const MAX_FAILS = 3;               // ৩ বারের বেশি (৪র্থ ব্যর্থতায়) ব্লক
const LOCK_MS = 72 * 3600 * 1000;

const valid = d => Array.isArray(d) && d.length === 128 && d.every(n => Number.isFinite(n) && Math.abs(n) < 2);
const distance = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
const isAdmin = async (db, uid) => uid === SUPER_ADMIN || (await db.doc(`admins/${uid}`).get()).exists;

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const send = (status, body) => res.status(status).json(body);
  if (req.method !== 'POST') return send(405, { code: 'method' });
  try {
    if (!getApps().length) initializeApp({ credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
    const auth = getAuth(), db = getFirestore();
    const { action, email, descriptor } = req.body || {};

    if (action === 'login') {
      const mail = String(email || '').trim().toLowerCase();
      if (!mail || mail.length > 200 || !valid(descriptor)) return send(400, { code: 'bad-request' });

      let user = null;
      try { user = await auth.getUserByEmail(mail); }
      catch (e) { if (!['auth/user-not-found', 'auth/invalid-email'].includes(e.code)) throw e; }
      const allowed = user && !user.disabled && !(await isAdmin(db, user.uid));

      const limitRef = db.doc(`faceLoginLimits/${createHash('sha256').update(mail).digest('hex')}`);
      const result = await db.runTransaction(async tx => {
        const limit = (await tx.get(limitRef)).data() || {};
        const until = limit.lockedUntil ? limit.lockedUntil.toMillis() : 0;
        if (until > Date.now()) return { code: 'locked', until };

        const face = allowed ? (await tx.get(db.doc(`faceProfiles/${user.uid}`))).data() : null;
        const gap = face ? distance(face.descriptor, descriptor) : null;
        console.log('face login:', !allowed ? 'no-account-or-admin' : !face ? 'no-face-saved' : `distance ${gap.toFixed(3)} limit ${THRESHOLD}`);
        if (face && gap < THRESHOLD) {
          tx.delete(limitRef);
          return { code: 'ok' };
        }
        const fails = (until ? 0 : limit.fails || 0) + 1;   // ব্লক শেষ হলে নতুন গণনা
        const lock = fails > MAX_FAILS;
        tx.set(limitRef, { fails, lockedUntil: lock ? Timestamp.fromMillis(Date.now() + LOCK_MS) : null });
        return lock ? { code: 'locked', until: Date.now() + LOCK_MS }
                    : { code: 'no-match', left: MAX_FAILS + 1 - fails };
      });

      if (result.code !== 'ok') return send(result.code === 'locked' ? 429 : 401, result);
      return send(200, { token: await auth.createCustomToken(user.uid) });
    }

    // বাকি কাজগুলোর জন্য আগে থেকে লগইন থাকা বাধ্যতামূলক
    const idToken = (req.headers.authorization || '').replace('Bearer ', '');
    let me;
    try { me = await auth.verifyIdToken(idToken, true); }
    catch { return send(401, { code: 'auth' }); }
    const ref = db.doc(`faceProfiles/${me.uid}`);

    if (action === 'status') return send(200, { enabled: (await ref.get()).exists });
    if (action === 'delete') { await ref.delete(); return send(200, { enabled: false }); }
    if (action === 'enroll') {
      if (!valid(descriptor)) return send(400, { code: 'bad-request' });
      if (!me.email) return send(400, { code: 'no-email' });
      if (await isAdmin(db, me.uid)) return send(403, { code: 'admin' });
      if (Date.now() / 1000 - me.auth_time > 600) return send(403, { code: 'relogin' });
      await ref.set({ descriptor, consentAt: FieldValue.serverTimestamp() });
      return send(200, { enabled: true });
    }
    return send(400, { code: 'bad-request' });
  } catch (e) {
    console.error('face api:', e.code || e.message);
    return send(500, { code: 'server' });
  }
};
