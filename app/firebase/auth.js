import {
  createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut,
  GoogleAuthProvider, signInWithPopup, sendEmailVerification,
  sendPasswordResetEmail, updateProfile, onAuthStateChanged, deleteUser,
} from "firebase/auth";
import { doc, setDoc, getDoc, deleteDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "./config.js";
import { DData } from "./db.js";

async function shape(u) {
  if (!u) return null;
  const token = await u.getIdTokenResult();
  return {
    uid: u.uid, email: u.email, displayName: u.displayName,
    emailVerified: u.emailVerified, isAdmin: token.claims.admin === true,
  };
}

async function ensureUserDoc(u, displayName) {
  const ref = doc(db, "users", u.uid);
  if (!(await getDoc(ref)).exists()) {
    await setDoc(ref, {
      displayName: displayName || u.displayName || "Użytkownik",
      email: u.email, role: "user", createdAt: serverTimestamp(),
    });
  }
}

export const DAuth = {
  init() { /* config.js już zainicjalizował app */ },
  onAuthChange(cb) { return onAuthStateChanged(auth, async (u) => cb(await shape(u))); },
  async register({ email, password, displayName }) {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(user, { displayName });
    await ensureUserDoc(user, displayName);
    await sendEmailVerification(user);
    return shape(user);
  },
  async login({ email, password }) {
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    return shape(user);
  },
  async loginWithGoogle() {
    const { user } = await signInWithPopup(auth, new GoogleAuthProvider());
    await ensureUserDoc(user);
    return shape(user);
  },
  logout() { return signOut(auth); },
  sendPasswordReset(email) { return sendPasswordResetEmail(auth, email); },
  resendVerification() { return sendEmailVerification(auth.currentUser); },
  currentUser() { return shape(auth.currentUser); },
  async deleteAccount() {
    const u = auth.currentUser;
    if (!u) return;
    const uid = u.uid;
    const [signups, reservations] = await Promise.all([DData.mySignups(), DData.myReservations()]);
    await Promise.all([
      ...signups.map((s) => DData.cancelSignup(s.id).catch(() => {})),
      ...reservations.filter((r) => r.status === "pending").map((r) => DData.cancelReservation(r.id).catch(() => {})),
    ]);
    await deleteDoc(doc(db, "users", uid)).catch(() => {});
    await deleteUser(u);
  },
};
