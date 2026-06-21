# Konta użytkowników — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dodać rejestrację/logowanie użytkowników, a po weryfikacji e-mail — zapisy na wydarzenia i rezerwacje książek, plus panel admina; backend na Firebase, frontend zostaje statyczny.

**Architecture:** Firebase Auth + Cloud Firestore z Security Rules egzekwującymi autoryzację. Frontend pozostaje statyczną aplikacją (nginx/Cloud Run) zbudowaną esbuildem; dochodzi bundlowany moduł `app/firebase/` wystawiający API na `window.DAuth`/`window.DData`. Brak własnego serwera; brak Cloud Functions (status książek zarządza admin).

**Tech Stack:** Firebase JS SDK v10 (modular), Firestore, esbuild (bundling), firebase-tools (emulator + deploy reguł), @firebase/rules-unit-testing + `node --test` (testy reguł).

## Global Constraints

- Projekt Firebase włączony na istniejącym GCP `desiderata-499313`.
- Frontend pozostaje statyczny (Cloud Run nginx); BEZ własnego serwera i BEZ Cloud Functions.
- Self-contained runtime: Firebase SDK bundlowany przez esbuild (bez CDN).
- Weryfikacja e-mail (`email_verified == true`) WYMAGANA przed utworzeniem zapisu i rezerwacji.
- Rola admin wyłącznie przez custom claim `admin == true` (klient NIE może jej nadać; pole `users.role` nie może być podniesione przez klienta).
- `displayName` = imię lub pseudonim (wymagane przy rejestracji e-mail).
- Cała kopia UI po polsku.
- Routing hash (`#/...`), spójny z obecnym `app/main.jsx`.
- `status` książki (`available`/`reserved`/`borrowed`) zmienia wyłącznie admin.
- `status` rezerwacji: `pending` (tworzy user) → `borrowed`/`returned` (zmienia admin); user może skasować własną `pending`.

---

## Plik / struktura (mapa)

- `firebase.json`, `.firebaserc` — konfiguracja Firebase CLI + emulatorów
- `firestore.rules` — reguły bezpieczeństwa (jedyna warstwa autoryzacji)
- `firestore.indexes.json` — indeksy zapytań
- `test/rules/*.test.mjs` — testy reguł (emulator + node:test)
- `app/firebase/config.js` — konfiguracja klienta Firebase (klucz publiczny) + init
- `app/firebase/auth.js` — opakowanie Firebase Auth → `window.DAuth`
- `app/firebase/db.js` — operacje Firestore → `window.DData`
- `app/firebase/index.js` — entry bundla (składa auth+db, woła init)
- `build.mjs` — dołożyć bundlowanie `app/firebase/index.js` do `dist/firebase.bundle.js`
- `app/auth-ui.jsx` — komponenty: LoginPage, RegisterPage, ResetPage, AccountPage, AuthGate, useAuth
- `app/admin.jsx` — AdminPage (zakładki: zapisy, rezerwacje, wydarzenia, książki)
- `app/components.jsx` — Header: stan zalogowania
- `app/pages2.jsx` — LibraryPage: przycisk „Zarezerwuj"; (events przeniesione do DData)
- `app/pages3.jsx` — RecruitmentPage→zapis do bazy; PrivacyPage→przepisana
- `app/main.jsx` — nowe trasy + AuthProvider
- `app/content.js` — usunąć `library`/`workshops` jako źródło prawdy (seed w bazie); zostawić `schedule` (mityngi, statyczne)
- `scripts/set-admin.mjs` — nadanie custom claim admin (Firebase Admin SDK)
- `scripts/seed.mjs` — zaczytanie początkowych wydarzeń i książek do Firestore
- `Desiderata.html` — dołożyć `<script>` modułu firebase (dev używa tego samego bundla z dist albo CDN-dev — patrz Task 8)

---

## Task 1: Zależności i szkielet Firebase CLI

**Files:**
- Modify: `package.json`
- Create: `.firebaserc`
- Create: `firebase.json`
- Create: `firestore.indexes.json`

**Interfaces:**
- Produces: skrypty npm `emulators`, `test:rules`, `build`; konfiguracja emulatorów (auth:9099, firestore:8080-emulator).

- [ ] **Step 1: Dodać zależności**

W `package.json` dodać do `dependencies` `"firebase": "10.13.0"` oraz do `devDependencies`: `"firebase-tools": "13.20.0"`, `"@firebase/rules-unit-testing": "3.0.4"`. Dodać skrypty:
```json
"scripts": {
  "build": "node build.mjs",
  "emulators": "firebase emulators:start --only auth,firestore",
  "test:rules": "firebase emulators:exec --only firestore 'node --test test/rules/'"
}
```

- [ ] **Step 2: Instalacja**

Run: `npm install`
Expected: instalacja bez błędów; `node_modules/firebase` i `node_modules/firebase-tools` obecne.

- [ ] **Step 3: `.firebaserc`**

```json
{ "projects": { "default": "desiderata-499313" } }
```

- [ ] **Step 4: `firebase.json`**

```json
{
  "firestore": { "rules": "firestore.rules", "indexes": "firestore.indexes.json" },
  "emulators": {
    "auth": { "port": 9099 },
    "firestore": { "port": 8080 },
    "ui": { "enabled": true }
  }
}
```

- [ ] **Step 5: pusty `firestore.indexes.json`**

```json
{ "indexes": [], "fieldOverrides": [] }
```

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json .firebaserc firebase.json firestore.indexes.json
git commit -m "chore: dodaj Firebase SDK, CLI i konfigurację emulatorów"
```

> Uwaga: projekt nie jest jeszcze repozytorium git. Przed pierwszym commitem wykonać `git init && git add -A && git commit -m "chore: import projektu Desiderata"` (za zgodą użytkownika). Dalsze kroki zakładają istniejące repo.

---

## Task 2: Reguły Firestore — szkielet + harness testowy (TDD)

**Files:**
- Create: `firestore.rules`
- Create: `test/rules/helpers.mjs`
- Create: `test/rules/users.test.mjs`

**Interfaces:**
- Consumes: emulator Firestore z Task 1.
- Produces: helper `getDb(auth)` zwracający Firestore powiązany z tożsamością (lub jej brakiem); plik reguł rozszerzany w kolejnych zadaniach.

- [ ] **Step 1: Failing test — właściciel czyta swój profil, obcy nie**

`test/rules/helpers.mjs`:
```js
import { initializeTestEnvironment } from "@firebase/rules-unit-testing";
import { readFileSync } from "node:fs";

export async function makeEnv() {
  return initializeTestEnvironment({
    projectId: "demo-desiderata",
    firestore: { rules: readFileSync("firestore.rules", "utf8"), host: "127.0.0.1", port: 8080 },
  });
}
// auth: undefined => niezalogowany; { sub, email_verified, admin } => token
export function ctx(env, auth) {
  return auth ? env.authenticatedContext(auth.sub, auth).firestore()
              : env.unauthenticatedContext().firestore();
}
```

`test/rules/users.test.mjs`:
```js
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { assertFails, assertSucceeds } from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { makeEnv, ctx } from "./helpers.mjs";

let env;
before(async () => { env = await makeEnv(); });
after(async () => { await env.cleanup(); });

test("właściciel czyta swój profil, obcy nie", async () => {
  await env.withSecurityRulesDisabled(async (c) => {
    await setDoc(doc(c.firestore(), "users/u1"),
      { displayName: "Ala", email: "a@x.pl", role: "user", createdAt: 1 });
  });
  const me = ctx(env, { sub: "u1", email_verified: true });
  const other = ctx(env, { sub: "u2", email_verified: true });
  await assertSucceeds(getDoc(doc(me, "users/u1")));
  await assertFails(getDoc(doc(other, "users/u1")));
});
```

- [ ] **Step 2: Uruchom test — ma paść (brak reguł)**

Run: `npm run test:rules`
Expected: FAIL (domyślne reguły blokują wszystko lub plik nie istnieje).

- [ ] **Step 3: Minimalne reguły dla `users`**

`firestore.rules`:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isSignedIn() { return request.auth != null; }
    function isVerified() { return isSignedIn() && request.auth.token.email_verified == true; }
    function isAdmin() { return isSignedIn() && request.auth.token.admin == true; }
    function isOwner(uid) { return isSignedIn() && request.auth.uid == uid; }

    match /users/{uid} {
      allow read: if isOwner(uid) || isAdmin();
      allow create: if isOwner(uid)
        && request.resource.data.role == 'user'
        && request.resource.data.keys().hasOnly(['displayName','email','role','createdAt']);
      allow update: if (isOwner(uid) && request.resource.data.role == resource.data.role) || isAdmin();
      allow delete: if isOwner(uid) || isAdmin();
    }
  }
}
```

- [ ] **Step 4: Uruchom test — ma przejść**

Run: `npm run test:rules`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add firestore.rules test/rules/
git commit -m "test+feat: reguły Firestore dla kolekcji users (TDD)"
```

---

## Task 3: Reguły — events i books (publiczny odczyt, zapis admin)

**Files:**
- Modify: `firestore.rules`
- Create: `test/rules/catalog.test.mjs`

**Interfaces:**
- Consumes: helpery z Task 2.
- Produces: reguły `events` i `books`.

- [ ] **Step 1: Failing tests**

`test/rules/catalog.test.mjs`:
```js
import { test, before, after } from "node:test";
import { assertFails, assertSucceeds } from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { makeEnv, ctx } from "./helpers.mjs";

let env;
before(async () => { env = await makeEnv(); });
after(async () => { await env.cleanup(); });

test("każdy czyta events; tylko admin pisze", async () => {
  await env.withSecurityRulesDisabled(async (c) => {
    await setDoc(doc(c.firestore(), "events/e1"), { title: "Warsztat", active: true });
  });
  const guest = ctx(env, undefined);
  const user = ctx(env, { sub: "u1", email_verified: true });
  const admin = ctx(env, { sub: "a1", email_verified: true, admin: true });
  await assertSucceeds(getDoc(doc(guest, "events/e1")));
  await assertFails(setDoc(doc(user, "events/e2"), { title: "X" }));
  await assertSucceeds(setDoc(doc(admin, "events/e2"), { title: "X" }));
});

test("books: analogicznie", async () => {
  const user = ctx(env, { sub: "u1", email_verified: true });
  const admin = ctx(env, { sub: "a1", email_verified: true, admin: true });
  await assertFails(setDoc(doc(user, "books/b1"), { title: "K" }));
  await assertSucceeds(setDoc(doc(admin, "books/b1"), { title: "K", status: "available" }));
});
```

- [ ] **Step 2: Uruchom — ma paść**

Run: `npm run test:rules`
Expected: FAIL (brak reguł events/books).

- [ ] **Step 3: Dodać reguły**

W `firestore.rules`, przed zamykającymi `}` bloku `documents`:
```
    match /events/{eventId} {
      allow read: if true;
      allow create, update, delete: if isAdmin();
    }
    match /books/{bookId} {
      allow read: if true;
      allow create, update, delete: if isAdmin();
    }
```

- [ ] **Step 4: Uruchom — ma przejść**

Run: `npm run test:rules`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add firestore.rules test/rules/catalog.test.mjs
git commit -m "test+feat: reguły events/books (odczyt publiczny, zapis admin)"
```

---

## Task 4: Reguły — signups (zapis wymaga weryfikacji e-mail)

**Files:**
- Modify: `firestore.rules`
- Create: `test/rules/signups.test.mjs`

**Interfaces:**
- Produces: reguły `signups`.

- [ ] **Step 1: Failing tests**

`test/rules/signups.test.mjs`:
```js
import { test, before, after } from "node:test";
import { assertFails, assertSucceeds } from "@firebase/rules-unit-testing";
import { doc, setDoc, getDoc, deleteDoc } from "firebase/firestore";
import { makeEnv, ctx } from "./helpers.mjs";

let env;
before(async () => { env = await makeEnv(); });
after(async () => { await env.cleanup(); });

test("zweryfikowany user tworzy własny zapis; niezweryfikowany nie", async () => {
  const verified = ctx(env, { sub: "u1", email_verified: true });
  const unverified = ctx(env, { sub: "u2", email_verified: false });
  await assertSucceeds(setDoc(doc(verified, "signups/s1"),
    { uid: "u1", eventId: "e1", displayName: "Ala", createdAt: 1 }));
  await assertFails(setDoc(doc(unverified, "signups/s2"),
    { uid: "u2", eventId: "e1", displayName: "Ola", createdAt: 1 }));
});

test("nie można utworzyć zapisu z cudzym uid", async () => {
  const u = ctx(env, { sub: "u1", email_verified: true });
  await assertFails(setDoc(doc(u, "signups/s3"),
    { uid: "u2", eventId: "e1", displayName: "X", createdAt: 1 }));
});

test("user czyta/kasuje tylko swój zapis; admin czyta wszystkie", async () => {
  await env.withSecurityRulesDisabled(async (c) => {
    await setDoc(doc(c.firestore(), "signups/s4"), { uid: "u1", eventId: "e1", displayName: "A", createdAt: 1 });
  });
  const owner = ctx(env, { sub: "u1", email_verified: true });
  const other = ctx(env, { sub: "u2", email_verified: true });
  const admin = ctx(env, { sub: "a1", email_verified: true, admin: true });
  await assertSucceeds(getDoc(doc(owner, "signups/s4")));
  await assertFails(getDoc(doc(other, "signups/s4")));
  await assertSucceeds(getDoc(doc(admin, "signups/s4")));
  await assertSucceeds(deleteDoc(doc(owner, "signups/s4")));
});
```

- [ ] **Step 2: Uruchom — ma paść**

Run: `npm run test:rules`
Expected: FAIL.

- [ ] **Step 3: Dodać reguły**

```
    match /signups/{signupId} {
      allow read: if isAdmin() || (isSignedIn() && resource.data.uid == request.auth.uid);
      allow create: if isVerified() && request.resource.data.uid == request.auth.uid;
      allow delete: if isAdmin() || (isSignedIn() && resource.data.uid == request.auth.uid);
    }
```

- [ ] **Step 4: Uruchom — ma przejść**

Run: `npm run test:rules`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add firestore.rules test/rules/signups.test.mjs
git commit -m "test+feat: reguły signups (zapis wymaga weryfikacji e-mail)"
```

---

## Task 5: Reguły — reservations

**Files:**
- Modify: `firestore.rules`
- Create: `test/rules/reservations.test.mjs`

**Interfaces:**
- Produces: reguły `reservations`.

- [ ] **Step 1: Failing tests**

`test/rules/reservations.test.mjs`:
```js
import { test, before, after } from "node:test";
import { assertFails, assertSucceeds } from "@firebase/rules-unit-testing";
import { doc, setDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { makeEnv, ctx } from "./helpers.mjs";

let env;
before(async () => { env = await makeEnv(); });
after(async () => { await env.cleanup(); });

test("zweryfikowany tworzy pending; status borrowed/returned tylko admin", async () => {
  const u = ctx(env, { sub: "u1", email_verified: true });
  const admin = ctx(env, { sub: "a1", email_verified: true, admin: true });
  await assertSucceeds(setDoc(doc(u, "reservations/r1"),
    { uid: "u1", bookId: "b1", status: "pending", createdAt: 1 }));
  await assertFails(updateDoc(doc(u, "reservations/r1"), { status: "borrowed" }));
  await assertSucceeds(updateDoc(doc(admin, "reservations/r1"), { status: "borrowed" }));
});

test("nie można utworzyć rezerwacji od razu jako borrowed", async () => {
  const u = ctx(env, { sub: "u1", email_verified: true });
  await assertFails(setDoc(doc(u, "reservations/r2"),
    { uid: "u1", bookId: "b2", status: "borrowed", createdAt: 1 }));
});

test("user kasuje własną pending, ale nie cudzą", async () => {
  await env.withSecurityRulesDisabled(async (c) => {
    await setDoc(doc(c.firestore(), "reservations/r3"), { uid: "u1", bookId: "b3", status: "pending", createdAt: 1 });
    await setDoc(doc(c.firestore(), "reservations/r4"), { uid: "u9", bookId: "b4", status: "pending", createdAt: 1 });
  });
  const u = ctx(env, { sub: "u1", email_verified: true });
  await assertSucceeds(deleteDoc(doc(u, "reservations/r3")));
  await assertFails(deleteDoc(doc(u, "reservations/r4")));
});
```

- [ ] **Step 2: Uruchom — ma paść**

Run: `npm run test:rules`
Expected: FAIL.

- [ ] **Step 3: Dodać reguły**

```
    match /reservations/{resId} {
      allow read: if isAdmin() || (isSignedIn() && resource.data.uid == request.auth.uid);
      allow create: if isVerified()
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.status == 'pending';
      allow update: if isAdmin();
      allow delete: if isAdmin()
        || (isSignedIn() && resource.data.uid == request.auth.uid && resource.data.status == 'pending');
    }
```

- [ ] **Step 4: Uruchom — ma przejść**

Run: `npm run test:rules`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add firestore.rules test/rules/reservations.test.mjs
git commit -m "test+feat: reguły reservations (pending przez usera, statusy przez admina)"
```

---

## Task 6: Konfiguracja klienta Firebase

**Files:**
- Create: `app/firebase/config.js`

**Interfaces:**
- Produces: `export const app, auth, db;` (zainicjalizowane instancje Firebase). Łączy się z emulatorem, gdy `location.hostname === 'localhost'` lub `127.0.0.1`.

- [ ] **Step 1: Pobrać config z konsoli Firebase**

Ręcznie: w konsoli Firebase (projekt `desiderata-499313`) → Dodaj aplikację web → skopiować obiekt `firebaseConfig` (apiKey, authDomain, projectId, appId itd.). Klucz jest publiczny.

- [ ] **Step 2: Napisać `config.js`**

```js
import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "TU_WKLEIC_Z_KONSOLI",
  authDomain: "desiderata-499313.firebaseapp.com",
  projectId: "desiderata-499313",
  appId: "TU_WKLEIC_Z_KONSOLI",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

const local = ["localhost", "127.0.0.1"].includes(location.hostname);
if (local) {
  connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
}
```

> Wartości `apiKey`/`appId` wklejone z konsoli (Step 1) — to nie jest sekret.

- [ ] **Step 3: Commit**

```bash
git add app/firebase/config.js
git commit -m "feat: konfiguracja klienta Firebase (z auto-emulatorem na localhost)"
```

---

## Task 7: Moduł DAuth i DData + bundel

**Files:**
- Create: `app/firebase/auth.js`
- Create: `app/firebase/db.js`
- Create: `app/firebase/index.js`
- Modify: `build.mjs`

**Interfaces:**
- Produces (na `window`):
  - `DAuth.init()`, `DAuth.onAuthChange(cb)`, `DAuth.register({email,password,displayName})`, `DAuth.login({email,password})`, `DAuth.loginWithGoogle()`, `DAuth.logout()`, `DAuth.sendPasswordReset(email)`, `DAuth.resendVerification()`, `DAuth.currentUser()`, `DAuth.deleteAccount()`. Kształt usera: `{ uid, email, displayName, emailVerified, isAdmin }`.
  - `DData.listEvents()`, `DData.createEvent(d)`, `DData.updateEvent(id,d)`, `DData.deleteEvent(id)`, `DData.signUp(eventId)`, `DData.cancelSignup(signupId)`, `DData.mySignups()`, `DData.allSignups()`, `DData.listBooks()`, `DData.createBook(d)`, `DData.updateBook(id,d)`, `DData.deleteBook(id)`, `DData.reserveBook(bookId)`, `DData.cancelReservation(id)`, `DData.myReservations()`, `DData.allReservations()`, `DData.setReservationStatus(id,status)`.

- [ ] **Step 1: `app/firebase/auth.js`**

```js
import {
  createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut,
  GoogleAuthProvider, signInWithPopup, sendEmailVerification,
  sendPasswordResetEmail, updateProfile, onAuthStateChanged, deleteUser,
  setDoc as _,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "./config.js";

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
  async deleteAccount() { await deleteUser(auth.currentUser); },
};
```

- [ ] **Step 2: `app/firebase/db.js`**

```js
import {
  collection, addDoc, getDocs, getDoc, doc, updateDoc, deleteDoc,
  query, where, orderBy, serverTimestamp,
} from "firebase/firestore";
import { auth, db } from "./config.js";

const rows = (snap) => snap.docs.map((d) => ({ id: d.id, ...d.data() }));
const uid = () => auth.currentUser?.uid;
const dn = () => auth.currentUser?.displayName || "Użytkownik";

export const DData = {
  // events
  async listEvents() { return rows(await getDocs(query(collection(db, "events"), orderBy("startsAt")))); },
  async createEvent(d) { return (await addDoc(collection(db, "events"), { ...d, createdAt: serverTimestamp() })).id; },
  updateEvent(id, d) { return updateDoc(doc(db, "events", id), d); },
  deleteEvent(id) { return deleteDoc(doc(db, "events", id)); },
  // signups
  signUp(eventId) { return addDoc(collection(db, "signups"), { uid: uid(), eventId, displayName: dn(), createdAt: serverTimestamp() }); },
  cancelSignup(id) { return deleteDoc(doc(db, "signups", id)); },
  async mySignups() { return rows(await getDocs(query(collection(db, "signups"), where("uid", "==", uid())))); },
  async allSignups() { return rows(await getDocs(query(collection(db, "signups"), orderBy("createdAt", "desc")))); },
  // books
  async listBooks() { return rows(await getDocs(collection(db, "books"))); },
  async createBook(d) { return (await addDoc(collection(db, "books"), { status: "available", ...d })).id; },
  updateBook(id, d) { return updateDoc(doc(db, "books", id), d); },
  deleteBook(id) { return deleteDoc(doc(db, "books", id)); },
  // reservations
  reserveBook(bookId) { return addDoc(collection(db, "reservations"), { uid: uid(), bookId, status: "pending", createdAt: serverTimestamp() }); },
  cancelReservation(id) { return deleteDoc(doc(db, "reservations", id)); },
  async myReservations() { return rows(await getDocs(query(collection(db, "reservations"), where("uid", "==", uid())))); },
  async allReservations() { return rows(await getDocs(query(collection(db, "reservations"), orderBy("createdAt", "desc")))); },
  setReservationStatus(id, status) { return updateDoc(doc(db, "reservations", id), { status, updatedAt: serverTimestamp() }); },
};
```

- [ ] **Step 3: `app/firebase/index.js` (entry)**

```js
import { DAuth } from "./auth.js";
import { DData } from "./db.js";
DAuth.init();
window.DAuth = DAuth;
window.DData = DData;
window.dispatchEvent(new Event("firebase-ready"));
```

- [ ] **Step 4: Rozszerzyć `build.mjs` o bundel Firebase**

W `build.mjs`, po obecnym kroku 3 (przed kopiowaniem zasobów), dodać drugie wywołanie esbuild z bundlowaniem:
```js
  // 3b. bundel modułu Firebase (z importami → bundle:true)
  await esbuild({
    entryPoints: [".../app/firebase/index.js"], // użyć p("app/firebase/index.js").pathname
    bundle: true, minify: true, format: "iife", target: ["es2019"],
    outfile: ".../dist/firebase.bundle.js",      // p("dist/firebase.bundle.js").pathname
    legalComments: "none", write: true,
  });
```
W generowanym `INDEX_HTML` dodać przed `app.bundle.js`:
```html
  <script src="firebase.bundle.js"></script>
```

- [ ] **Step 5: Build i weryfikacja, że bundel powstaje**

Run: `npm run build`
Expected: `dist/firebase.bundle.js` istnieje; `dist/index.html` ładuje `firebase.bundle.js` przed `app.bundle.js`.

- [ ] **Step 6: Commit**

```bash
git add app/firebase/ build.mjs
git commit -m "feat: moduł DAuth/DData (Firebase) + bundlowanie w build.mjs"
```

---

## Task 8: useAuth + AuthProvider + integracja w Desiderata.html (dev)

**Files:**
- Create: `app/auth-ui.jsx` (na razie tylko `useAuth` + `AuthProvider`)
- Modify: `Desiderata.html`
- Modify: `app/main.jsx`

**Interfaces:**
- Produces: `window.useAuth()` → `{ user, loading }`; `window.AuthProvider` (komponent); kontekst aktualnego użytkownika dla całej aplikacji.

- [ ] **Step 1: `app/auth-ui.jsx` — kontekst auth**

```jsx
const AuthCtx = React.createContext({ user: null, loading: true });
function AuthProvider({ children }) {
  const [state, setState] = React.useState({ user: null, loading: true });
  React.useEffect(() => {
    let unsub = () => {};
    const start = () => { unsub = window.DAuth.onAuthChange((user) => setState({ user, loading: false })); };
    if (window.DAuth) start();
    else window.addEventListener("firebase-ready", start, { once: true });
    return () => unsub();
  }, []);
  return <AuthCtx.Provider value={state}>{children}</AuthCtx.Provider>;
}
function useAuth() { return React.useContext(AuthCtx); }
Object.assign(window, { AuthProvider, useAuth });
```

- [ ] **Step 2: Dev — załadować bundel firebase w `Desiderata.html`**

W `Desiderata.html` dodać przed pozostałymi `<script type="text/babel">` (po React/Babel CDN) i przed `app/main.jsx`:
```html
  <script src="dist/firebase.bundle.js"></script>
  <script type="text/babel" src="app/auth-ui.jsx"></script>
```
(W dev wymagane wcześniejsze `npm run build`, by `dist/firebase.bundle.js` istniał. Alternatywa dev: oddzielny mały bundel — pominięta dla prostoty.)

- [ ] **Step 3: Owinąć aplikację w AuthProvider**

W `app/main.jsx`, w `ReactDOM.createRoot(...).render(...)`, owinąć `<App/>`:
```jsx
ReactDOM.createRoot(document.getElementById("root")).render(
  <AuthProvider><App /></AuthProvider>
);
```

- [ ] **Step 4: Build + headless render — strona działa, brak błędów**

Run: `npm run build` a następnie (z `dist/`) headless render jak w `DEPLOY.md`.
Expected: `#root` wypełniony; w konsoli brak nieobsłużonych wyjątków `DAuth`.

- [ ] **Step 5: Commit**

```bash
git add app/auth-ui.jsx Desiderata.html app/main.jsx
git commit -m "feat: AuthProvider/useAuth + ładowanie modułu Firebase"
```

---

## Task 9: Strony rejestracji / logowania / resetu hasła

**Files:**
- Modify: `app/auth-ui.jsx` (dodać LoginPage, RegisterPage, ResetPage)
- Modify: `app/main.jsx` (trasy)

**Interfaces:**
- Consumes: `window.DAuth`, `useAuth`.
- Produces: `window.LoginPage`, `window.RegisterPage`, `window.ResetPage`.

- [ ] **Step 1: RegisterPage**

```jsx
function RegisterPage({ navigate }) {
  const [f, setF] = React.useState({ displayName: "", email: "", password: "", consent: false });
  const [err, setErr] = React.useState(""); const [done, setDone] = React.useState(false);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  const submit = async (e) => {
    e.preventDefault(); setErr("");
    if (!f.displayName.trim()) return setErr("Podaj imię lub pseudonim.");
    if (!f.consent) return setErr("Wymagana zgoda na przetwarzanie danych.");
    try { await window.DAuth.register(f); setDone(true); }
    catch (e) { setErr(mapAuthErr(e)); }
  };
  if (done) return (
    <main id="main" className="page"><section className="section"><div className="wrap wrap-narrow">
      <h1 className="display-l">Sprawdź skrzynkę</h1>
      <p className="lead">Wysłaliśmy link weryfikacyjny na {f.email}. Kliknij go, zanim zapiszesz się na wydarzenie lub zarezerwujesz książkę.</p>
      <button className="btn" onClick={() => navigate("#/logowanie")}>Przejdź do logowania</button>
    </div></section></main>
  );
  return (
    <main id="main" className="page"><section className="section"><div className="wrap wrap-narrow">
      <h1 className="display-l" style={{ marginBottom: 24 }}>Załóż konto</h1>
      <form onSubmit={submit} noValidate>
        <div className="field"><label>Imię lub pseudonim</label><input value={f.displayName} onChange={set("displayName")} /></div>
        <div className="field"><label>E-mail</label><input type="email" value={f.email} onChange={set("email")} /></div>
        <div className="field"><label>Hasło</label><input type="password" value={f.password} onChange={set("password")} /></div>
        <label className={`checkbox-card ${f.consent ? "checked" : ""}`}><input type="checkbox" checked={f.consent} onChange={set("consent")} /><span className="cc-title" style={{ fontSize: 14 }}>Zgadzam się na przetwarzanie moich danych (imię, e-mail) w celu obsługi konta. Zob. Polityka Prywatności.</span></label>
        {err && <p className="err-msg" style={{ marginTop: 10 }}>{err}</p>}
        <button className="btn" style={{ marginTop: 20 }}>Załóż konto</button>
      </form>
      <hr className="rule" style={{ margin: "24px 0" }} />
      <button className="btn btn-ghost" onClick={() => window.DAuth.loginWithGoogle().then(() => navigate("#/konto")).catch((e)=>setErr(mapAuthErr(e)))}>Kontynuuj z Google</button>
    </div></section></main>
  );
}
```

- [ ] **Step 2: LoginPage + ResetPage + helper błędów**

```jsx
function mapAuthErr(e) {
  const c = e?.code || "";
  if (c.includes("invalid-credential") || c.includes("wrong-password")) return "Błędny e-mail lub hasło.";
  if (c.includes("email-already-in-use")) return "Konto z tym e-mailem już istnieje.";
  if (c.includes("weak-password")) return "Hasło zbyt słabe (min. 6 znaków).";
  if (c.includes("popup-closed")) return "Logowanie Google przerwane.";
  return "Coś poszło nie tak. Spróbuj ponownie.";
}
function LoginPage({ navigate }) {
  const [f, setF] = React.useState({ email: "", password: "" });
  const [err, setErr] = React.useState("");
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const submit = async (e) => { e.preventDefault(); setErr(""); try { await window.DAuth.login(f); navigate("#/konto"); } catch (e) { setErr(mapAuthErr(e)); } };
  return (
    <main id="main" className="page"><section className="section"><div className="wrap wrap-narrow">
      <h1 className="display-l" style={{ marginBottom: 24 }}>Zaloguj się</h1>
      <form onSubmit={submit} noValidate>
        <div className="field"><label>E-mail</label><input type="email" value={f.email} onChange={set("email")} /></div>
        <div className="field"><label>Hasło</label><input type="password" value={f.password} onChange={set("password")} /></div>
        {err && <p className="err-msg">{err}</p>}
        <button className="btn" style={{ marginTop: 16 }}>Zaloguj</button>
      </form>
      <div style={{ display: "flex", gap: 16, marginTop: 16 }}>
        <button className="btn-link" onClick={() => navigate("#/rejestracja")}>Załóż konto</button>
        <button className="btn-link" onClick={() => navigate("#/reset-hasla")}>Nie pamiętam hasła</button>
      </div>
      <hr className="rule" style={{ margin: "24px 0" }} />
      <button className="btn btn-ghost" onClick={() => window.DAuth.loginWithGoogle().then(() => navigate("#/konto")).catch((e)=>setErr(mapAuthErr(e)))}>Kontynuuj z Google</button>
    </div></section></main>
  );
}
function ResetPage({ navigate }) {
  const [email, setEmail] = React.useState(""); const [sent, setSent] = React.useState(false); const [err, setErr] = React.useState("");
  const submit = async (e) => { e.preventDefault(); try { await window.DAuth.sendPasswordReset(email); setSent(true); } catch (e) { setErr(mapAuthErr(e)); } };
  return (
    <main id="main" className="page"><section className="section"><div className="wrap wrap-narrow">
      <h1 className="display-l" style={{ marginBottom: 24 }}>Reset hasła</h1>
      {sent ? <p className="lead">Jeśli konto istnieje, wysłaliśmy link do zmiany hasła na {email}.</p> :
      <form onSubmit={submit}><div className="field"><label>E-mail</label><input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} /></div>{err && <p className="err-msg">{err}</p>}<button className="btn">Wyślij link</button></form>}
    </div></section></main>
  );
}
Object.assign(window, { LoginPage, RegisterPage, ResetPage, mapAuthErr });
```

- [ ] **Step 3: Trasy w `app/main.jsx`**

W bloku wyboru strony dodać:
```jsx
  else if (route === "#/logowanie") page = <LoginPage navigate={navigate} />;
  else if (route === "#/rejestracja") page = <RegisterPage navigate={navigate} />;
  else if (route === "#/reset-hasla") page = <ResetPage navigate={navigate} />;
```

- [ ] **Step 4: Emulator + ręczna weryfikacja happy-path**

Run: `npm run emulators` (osobny terminal), `npm run build`, serwuj `dist/`.
Sprawdź: rejestracja tworzy użytkownika (widoczny w UI emulatora Auth), w `users/` powstaje dokument, e-mail weryfikacyjny w logach emulatora.

- [ ] **Step 5: Commit**

```bash
git add app/auth-ui.jsx app/main.jsx
git commit -m "feat: strony rejestracji, logowania i resetu hasła"
```

---

## Task 10: Header — stan zalogowania + AccountPage

**Files:**
- Modify: `app/components.jsx` (Header)
- Modify: `app/auth-ui.jsx` (AccountPage)
- Modify: `app/main.jsx` (trasa `#/konto`)

**Interfaces:**
- Consumes: `useAuth`, `DAuth`, `DData.mySignups`, `DData.myReservations`, `DData.listEvents`, `DData.listBooks`.
- Produces: `window.AccountPage`.

- [ ] **Step 1: Header — przycisk konta/wyloguj**

W `Header` zastąpić stałe „Zapisz się" logiką auth:
```jsx
const { user } = useAuth();
// ...w .header-tools, zamiast linku "Zapisz się":
{user ? (
  <>
    <a className="btn btn-ghost hide-sm" href="#/konto" onClick={go("#/konto")}>{user.displayName || "Konto"}</a>
    {user.isAdmin && <a className="nav-admin btn-link hide-sm" href="#/admin" onClick={go("#/admin")}>Panel</a>}
    <button className="tool-btn" title="Wyloguj" onClick={() => window.DAuth.logout()}><Icon.close size={18} /></button>
  </>
) : (
  <a className="btn hide-sm" href="#/logowanie" onClick={go("#/logowanie")}>Zaloguj się</a>
)}
```
(Header musi mieć dostęp do `useAuth` — wywołać na górze komponentu.)

- [ ] **Step 2: AccountPage — moje zapisy + rezerwacje**

```jsx
function AccountPage({ navigate }) {
  const { user, loading } = useAuth();
  const [signups, setSignups] = React.useState([]); const [resv, setResv] = React.useState([]);
  const [events, setEvents] = React.useState([]); const [books, setBooks] = React.useState([]);
  React.useEffect(() => {
    if (!user) return;
    Promise.all([window.DData.mySignups(), window.DData.myReservations(), window.DData.listEvents(), window.DData.listBooks()])
      .then(([s, r, e, b]) => { setSignups(s); setResv(r); setEvents(e); setBooks(b); });
  }, [user]);
  if (loading) return <main id="main" className="page"><section className="section"><div className="wrap"><p className="muted">Ładowanie…</p></div></section></main>;
  if (!user) { navigate("#/logowanie"); return null; }
  const eName = (id) => events.find((e) => e.id === id)?.title || "Wydarzenie";
  const bName = (id) => books.find((b) => b.id === id)?.title || "Książka";
  return (
    <main id="main" className="page"><section className="section"><div className="wrap">
      <h1 className="display-l" style={{ marginBottom: 8 }}>Cześć, {user.displayName}.</h1>
      {!user.emailVerified && <p className="err-msg" style={{ marginBottom: 24 }}>Twój e-mail nie jest zweryfikowany. <button className="btn-link" onClick={() => window.DAuth.resendVerification()}>Wyślij link ponownie</button></p>}
      <div className="grid-2">
        <div>
          <h2 className="display-m" style={{ marginBottom: 16 }}>Moje zapisy</h2>
          {signups.length ? signups.map((s) => (
            <div key={s.id} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid var(--line)" }}>
              <span>{eName(s.eventId)}</span>
              <button className="btn-link" onClick={() => window.DData.cancelSignup(s.id).then(() => setSignups((x) => x.filter((y) => y.id !== s.id)))}>Odwołaj</button>
            </div>
          )) : <p className="muted">Brak zapisów.</p>}
        </div>
        <div>
          <h2 className="display-m" style={{ marginBottom: 16 }}>Moje rezerwacje</h2>
          {resv.length ? resv.map((r) => (
            <div key={r.id} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid var(--line)" }}>
              <span>{bName(r.bookId)} <span className="muted">({r.status})</span></span>
              {r.status === "pending" && <button className="btn-link" onClick={() => window.DData.cancelReservation(r.id).then(() => setResv((x) => x.filter((y) => y.id !== r.id)))}>Anuluj</button>}
            </div>
          )) : <p className="muted">Brak rezerwacji.</p>}
        </div>
      </div>
      <hr className="rule" style={{ margin: "32px 0" }} />
      <button className="btn-link" onClick={() => { if (confirm("Usunąć konto na stałe?")) window.DAuth.deleteAccount().then(() => navigate("#/")); }}>Usuń konto</button>
    </div></section></main>
  );
}
Object.assign(window, { AccountPage });
```

- [ ] **Step 3: Trasa `#/konto`**

W `app/main.jsx`: `else if (route === "#/konto") page = <AccountPage navigate={navigate} />;`

- [ ] **Step 4: Build + headless render — header pokazuje „Zaloguj się" dla gościa**

Run: `npm run build` + headless render.
Expected: w `#root` widoczny przycisk „Zaloguj się" (gość); brak błędów.

- [ ] **Step 5: Commit**

```bash
git add app/components.jsx app/auth-ui.jsx app/main.jsx
git commit -m "feat: stan zalogowania w headerze + strona konta (moje zapisy/rezerwacje)"
```

---

## Task 11: Wydarzenia — seed + zapis z bazy (zastępuje mailto)

**Files:**
- Create: `scripts/seed.mjs`
- Modify: `app/pages3.jsx` (RecruitmentPage → EventsPage)
- Modify: `app/main.jsx` (trasa `#/zapisy`)
- Modify: `app/content.js` (usunąć `workshops` jako źródło prawdy — przenieść do seeda)

**Interfaces:**
- Consumes: `DData.listEvents`, `DData.signUp`, `DData.mySignups`, `useAuth`.
- Produces: `window.EventsPage`.

- [ ] **Step 1: `scripts/seed.mjs` — zaczytać wydarzenia i książki**

```js
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { readFileSync } from "node:fs";
// Wymaga klucza konta serwisowego: GOOGLE_APPLICATION_CREDENTIALS lub --key
initializeApp();
const db = getFirestore();
const events = [
  { title: "Warsztat 1 — Fundamenty trzeźwości", description: "Czym jest uzależnienie i od czego zacząć.", type: "Warsztat", active: true, startsAt: new Date("2026-09-01T17:00:00") },
  { title: "Warsztat 2 — Rodzina i współuzależnienie", description: "Granice, komunikacja i troska o siebie.", type: "Warsztat", active: true, startsAt: new Date("2026-09-08T17:00:00") },
  { title: "Warsztat 3 — Praca z emocjami", description: "Rozpoznawanie i nazywanie uczuć.", type: "Warsztat", active: true, startsAt: new Date("2026-09-15T17:00:00") },
  { title: "Warsztat 4 — Schematy DDA", description: "Praca nad wzorcami z domu rodzinnego.", type: "Warsztat", active: true, startsAt: new Date("2026-09-22T17:00:00") },
];
const books = [
  { title: "Anonimowi Alkoholicy", author: "Wspólnota AA", category: "Podstawy", status: "available" },
  { title: "Toksyczni rodzice", author: "Susan Forward", category: "DDA", status: "available" },
];
for (const e of events) await db.collection("events").add(e);
for (const b of books) await db.collection("books").add(b);
console.log("seed OK");
```
(Pełna lista książek = przenieść z `app/content.js` `library`.)

- [ ] **Step 2: EventsPage (zastępuje RecruitmentPage)**

```jsx
function EventsPage({ navigate }) {
  const { user } = useAuth();
  const [events, setEvents] = React.useState([]); const [mine, setMine] = React.useState([]); const [msg, setMsg] = React.useState("");
  const load = () => { window.DData.listEvents().then(setEvents); if (user) window.DData.mySignups().then(setMine); };
  React.useEffect(load, [user]);
  const signedUp = (id) => mine.some((s) => s.eventId === id);
  const onSign = async (id) => {
    if (!user) return navigate("#/logowanie");
    if (!user.emailVerified) return setMsg("Najpierw zweryfikuj e-mail (link wysłaliśmy przy rejestracji).");
    await window.DData.signUp(id); window.DData.mySignups().then(setMine);
  };
  return (
    <main id="main" className="page">
      <PageHero eyebrow="Wydarzenia i warsztaty" crumb="Zapisy" navigate={navigate} title="Zapisz się na warsztaty." lead="Wybierz wydarzenie i zapisz się jednym kliknięciem. Zapis trafia bezpiecznie do systemu klubu." />
      <section className="section"><div className="wrap">
        {msg && <p className="err-msg" style={{ marginBottom: 16 }}>{msg}</p>}
        <div className="grid-2">
          {events.map((e) => (
            <div className="card" key={e.id}>
              <h3 className="display-m" style={{ fontSize: "1.3rem", marginBottom: 8 }}>{e.title}</h3>
              <p className="ink2" style={{ marginBottom: 16 }}>{e.description}</p>
              {signedUp(e.id)
                ? <span className="badge available"><span className="chip-dot"></span>Jesteś zapisany</span>
                : <button className="btn" onClick={() => onSign(e.id)}>{user ? "Zapisz się" : "Zaloguj się, by się zapisać"}</button>}
            </div>
          ))}
        </div>
      </div></section>
    </main>
  );
}
Object.assign(window, { EventsPage });
```

- [ ] **Step 3: Trasa `#/zapisy` → EventsPage**

W `app/main.jsx` zmienić `RecruitmentPage` na `EventsPage` dla `#/zapisy`. Usunąć stary `RecruitmentPage` lub zostawić nieużywany (preferowane: usunąć eksport i komponent z `pages3.jsx`).

- [ ] **Step 4: Uruchomić seed na emulatorze i sprawdzić zapis**

Run: emulator + `npm run build` + serwuj `dist/`. Zaloguj zweryfikowanego usera (w emulatorze można oznaczyć e-mail jako verified), kliknij „Zapisz się", sprawdź dokument w `signups/` (UI emulatora).

- [ ] **Step 5: Commit**

```bash
git add scripts/seed.mjs app/pages3.jsx app/main.jsx app/content.js
git commit -m "feat: wydarzenia z Firestore + zapis do bazy (zastępuje mailto)"
```

---

## Task 12: Biblioteczka — rezerwacja online

**Files:**
- Modify: `app/pages2.jsx` (LibraryPage)

**Interfaces:**
- Consumes: `DData.listBooks`, `DData.reserveBook`, `DData.myReservations`, `useAuth`.

- [ ] **Step 1: LibraryPage z bazy + przycisk Zarezerwuj**

Zastąpić źródło `C.library` danymi z `DData.listBooks()`; dodać stan rezerwacji bieżącego usera:
```jsx
function LibraryPage({ navigate }) {
  const { user } = useAuth();
  const [books, setBooks] = React.useState([]); const [mine, setMine] = React.useState([]); const [msg, setMsg] = React.useState("");
  const [q, setQ] = React.useState("");
  React.useEffect(() => { window.DData.listBooks().then(setBooks); if (user) window.DData.myReservations().then(setMine); }, [user]);
  const reservedByMe = (id) => mine.some((r) => r.bookId === id && r.status !== "returned");
  const onReserve = async (id) => {
    if (!user) return navigate("#/logowanie");
    if (!user.emailVerified) return setMsg("Najpierw zweryfikuj e-mail.");
    await window.DData.reserveBook(id); window.DData.myReservations().then(setMine);
  };
  const shown = books.filter((b) => (b.title + b.author).toLowerCase().includes(q.toLowerCase()));
  return (
    <main id="main" className="page">
      <PageHero eyebrow="Wirtualna biblioteczka" crumb="Biblioteczka" navigate={navigate} title="Literatura, która pomaga zrozumieć." lead="Sprawdź dostępność i zarezerwuj książkę online. Odbiór i zwrot potwierdza klub." />
      <section className="section"><div className="wrap">
        {msg && <p className="err-msg" style={{ marginBottom: 16 }}>{msg}</p>}
        <div className="field" style={{ maxWidth: 360, marginBottom: 24 }}><input placeholder="Szukaj…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="grid-3">
          {shown.map((b) => (
            <article className="card" key={b.id} style={{ display: "flex", flexDirection: "column" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", marginBottom: 6 }}>{b.title}</h3>
              <p className="muted" style={{ marginBottom: 16, flex: 1 }}>{b.author}</p>
              {reservedByMe(b.id)
                ? <span className="badge available"><span className="chip-dot"></span>Zarezerwowana przez Ciebie</span>
                : b.status === "available"
                  ? <button className="btn" onClick={() => onReserve(b.id)}>{user ? "Zarezerwuj" : "Zaloguj się, by zarezerwować"}</button>
                  : <span className="badge borrowed"><span className="chip-dot"></span>Niedostępna</span>}
            </article>
          ))}
        </div>
      </div></section>
    </main>
  );
}
```

- [ ] **Step 2: Build + headless — katalog renderuje się publicznie (gość widzi książki, przycisk „Zaloguj się, by zarezerwować")**

Run: emulator + seed + `npm run build` + render.
Expected: lista książek z bazy; gość widzi CTA logowania.

- [ ] **Step 3: Commit**

```bash
git add app/pages2.jsx
git commit -m "feat: biblioteczka z rezerwacją online (Firestore)"
```

---

## Task 13: Panel admina

**Files:**
- Create: `app/admin.jsx`
- Modify: `app/main.jsx` (trasa `#/admin` + ładowanie skryptu w Desiderata.html/build)
- Modify: `Desiderata.html`, `build.mjs` (dołączyć `app/admin.jsx`)

**Interfaces:**
- Consumes: `DData.*` (allSignups, allReservations, setReservationStatus, create/update/deleteEvent, create/update/deleteBook), `useAuth`.
- Produces: `window.AdminPage`.

- [ ] **Step 1: AdminPage z zakładkami**

```jsx
function AdminPage({ navigate }) {
  const { user, loading } = useAuth();
  const [tab, setTab] = React.useState("zapisy");
  const [signups, setSignups] = React.useState([]); const [resv, setResv] = React.useState([]);
  const [events, setEvents] = React.useState([]); const [books, setBooks] = React.useState([]);
  React.useEffect(() => {
    if (!user?.isAdmin) return;
    window.DData.allSignups().then(setSignups); window.DData.allReservations().then(setResv);
    window.DData.listEvents().then(setEvents); window.DData.listBooks().then(setBooks);
  }, [user]);
  if (loading) return <main className="page"><section className="section"><div className="wrap"><p className="muted">Ładowanie…</p></div></section></main>;
  if (!user?.isAdmin) { navigate("#/"); return null; }
  const setStatus = (id, status) => window.DData.setReservationStatus(id, status).then(() => window.DData.allReservations().then(setResv));
  return (
    <main id="main" className="page"><section className="section"><div className="wrap">
      <h1 className="display-l" style={{ marginBottom: 24 }}>Panel klubu</h1>
      <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
        {["zapisy", "rezerwacje", "wydarzenia", "ksiazki"].map((t) => (
          <button key={t} className="chip" style={{ background: tab === t ? "var(--ink)" : "transparent", color: tab === t ? "var(--on-ink)" : "var(--ink-2)" }} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>
      {tab === "zapisy" && <table className="sched"><thead><tr><th>Osoba</th><th>Wydarzenie</th></tr></thead><tbody>
        {signups.map((s) => <tr key={s.id}><td>{s.displayName}</td><td>{events.find((e) => e.id === s.eventId)?.title || s.eventId}</td></tr>)}
      </tbody></table>}
      {tab === "rezerwacje" && <table className="sched"><thead><tr><th>Książka</th><th>Status</th><th>Akcja</th></tr></thead><tbody>
        {resv.map((r) => <tr key={r.id}>
          <td>{books.find((b) => b.id === r.bookId)?.title || r.bookId}</td><td>{r.status}</td>
          <td style={{ display: "flex", gap: 8 }}>
            <button className="btn-link" onClick={() => setStatus(r.id, "borrowed")}>Wydana</button>
            <button className="btn-link" onClick={() => setStatus(r.id, "returned")}>Zwrócona</button>
          </td></tr>)}
      </tbody></table>}
      {tab === "wydarzenia" && <EventsAdmin events={events} reload={() => window.DData.listEvents().then(setEvents)} />}
      {tab === "ksiazki" && <BooksAdmin books={books} reload={() => window.DData.listBooks().then(setBooks)} />}
    </div></section></main>
  );
}
function EventsAdmin({ events, reload }) {
  const [f, setF] = React.useState({ title: "", description: "" });
  const add = async () => { if (!f.title) return; await window.DData.createEvent({ ...f, active: true, startsAt: new Date() }); setF({ title: "", description: "" }); reload(); };
  return (<div>
    <div className="field"><label>Tytuł</label><input value={f.title} onChange={(e) => setF((s) => ({ ...s, title: e.target.value }))} /></div>
    <div className="field"><label>Opis</label><input value={f.description} onChange={(e) => setF((s) => ({ ...s, description: e.target.value }))} /></div>
    <button className="btn" onClick={add}>Dodaj wydarzenie</button>
    <hr className="rule" style={{ margin: "20px 0" }} />
    {events.map((e) => <div key={e.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--line)" }}><span>{e.title}</span><button className="btn-link" onClick={() => window.DData.deleteEvent(e.id).then(reload)}>Usuń</button></div>)}
  </div>);
}
function BooksAdmin({ books, reload }) {
  const [f, setF] = React.useState({ title: "", author: "", category: "" });
  const add = async () => { if (!f.title) return; await window.DData.createBook(f); setF({ title: "", author: "", category: "" }); reload(); };
  return (<div>
    <div className="field"><label>Tytuł</label><input value={f.title} onChange={(e) => setF((s) => ({ ...s, title: e.target.value }))} /></div>
    <div className="field"><label>Autor</label><input value={f.author} onChange={(e) => setF((s) => ({ ...s, author: e.target.value }))} /></div>
    <button className="btn" onClick={add}>Dodaj książkę</button>
    <hr className="rule" style={{ margin: "20px 0" }} />
    {books.map((b) => <div key={b.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--line)" }}><span>{b.title} <span className="muted">({b.status})</span></span><button className="btn-link" onClick={() => window.DData.deleteBook(b.id).then(reload)}>Usuń</button></div>)}
  </div>);
}
Object.assign(window, { AdminPage });
```

- [ ] **Step 2: Załadować `app/admin.jsx` (Desiderata.html + build.mjs SOURCES) i dodać trasę**

W `Desiderata.html` dodać `<script type="text/babel" src="app/admin.jsx"></script>` (przed `app/main.jsx`). W `build.mjs` dodać `"app/admin.jsx"` i `"app/auth-ui.jsx"` do listy `SOURCES` (przed `app/main.jsx`). W `app/main.jsx`: `else if (route === "#/admin") page = <AdminPage navigate={navigate} />;`

- [ ] **Step 3: Build + render (gość/uzytkownik bez admina → redirect na #/)**

Run: `npm run build` + render `#/admin` jako gość.
Expected: brak panelu (redirect), brak błędów.

- [ ] **Step 4: Commit**

```bash
git add app/admin.jsx app/main.jsx Desiderata.html build.mjs
git commit -m "feat: panel admina (zapisy, rezerwacje, wydarzenia, książki)"
```

---

## Task 14: Skrypt nadania roli admin

**Files:**
- Create: `scripts/set-admin.mjs`

**Interfaces:**
- Produces: CLI ustawiające custom claim `admin:true` dla podanego e-maila.

- [ ] **Step 1: `scripts/set-admin.mjs`**

```js
import { initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
initializeApp(); // wymaga GOOGLE_APPLICATION_CREDENTIALS (klucz konta serwisowego)
const email = process.argv[2];
if (!email) { console.error("Użycie: node scripts/set-admin.mjs <email>"); process.exit(1); }
const user = await getAuth().getUserByEmail(email);
await getAuth().setCustomUserClaims(user.uid, { admin: true });
console.log(`Nadano admin: ${email} (${user.uid}). Użytkownik musi się przelogować.`);
```

- [ ] **Step 2: Udokumentować użycie w DEPLOY.md**

Dopisać sekcję: jak pobrać klucz konta serwisowego i uruchomić `GOOGLE_APPLICATION_CREDENTIALS=... node scripts/set-admin.mjs sekretariat@desiderata.org.pl`.

- [ ] **Step 3: Commit**

```bash
git add scripts/set-admin.mjs DEPLOY.md
git commit -m "feat: skrypt nadania roli admin (custom claim)"
```

---

## Task 15: Przepisanie Polityki Prywatności (RODO)

**Files:**
- Modify: `app/pages3.jsx` (PrivacyPage)

- [ ] **Step 1: Zaktualizować sekcje PrivacyPage**

Zastąpić deklaracje „brak bazy danych / dane tylko mailto" treścią:
```js
const sections = [
  { h: "Administrator danych", p: `Administratorem jest ${C.org.full}, ${C.org.addr}, kontakt: ${C.org.email}.` },
  { h: "Jakie dane przetwarzamy", p: "Przy zakładaniu konta przetwarzamy imię/pseudonim oraz adres e-mail. Zapisy na wydarzenia i rezerwacje książek są powiązane z Twoim kontem." },
  { h: "Podstawa prawna i cel", p: "Dane przetwarzamy na podstawie Twojej zgody (art. 6 ust. 1 lit. a RODO) w celu obsługi konta, zapisów na wydarzenia i rezerwacji biblioteki." },
  { h: "Podmiot przetwarzający", p: "Dane przechowujemy w usłudze Google Firebase (Google Cloud) jako podmiocie przetwarzającym, w infrastrukturze UE." },
  { h: "Twoje prawa", p: "Masz prawo dostępu, sprostowania i usunięcia danych. Konto możesz usunąć samodzielnie w zakładce „Konto" lub pisząc do nas." },
  { h: "Okres przechowywania", p: "Dane przechowujemy do czasu usunięcia konta lub cofnięcia zgody." },
  { h: "Bezpieczeństwo", p: "Połączenie szyfrowane (HTTPS). Dostęp do danych chronią reguły bezpieczeństwa; dane widzi tylko ich właściciel oraz upoważniony zarząd klubu." },
];
```

- [ ] **Step 2: Usunąć zdezaktualizowaną stopkę „prototyp/brak bazy"**

Zmienić końcową notkę karty na informację, że polityka dotyczy działającego serwisu z kontami.

- [ ] **Step 3: Build + render `#/prywatnosc`**

Run: `npm run build` + render.
Expected: nowe sekcje widoczne, brak wzmianek „brak bazy danych".

- [ ] **Step 4: Commit**

```bash
git add app/pages3.jsx
git commit -m "docs: przepisana Polityka Prywatności pod konta i RODO"
```

---

## Task 16: Deploy reguł + aplikacji

**Files:**
- Modify: `DEPLOY.md`

- [ ] **Step 1: Wdrożyć reguły Firestore**

Run: `firebase deploy --only firestore:rules,firestore:indexes`
Expected: reguły opublikowane w `desiderata-499313`.

- [ ] **Step 2: Włączyć dostawców logowania w konsoli**

W konsoli Firebase → Authentication → Sign-in method: włączyć **Email/Password** i **Google**. Dodać domenę Cloud Run do „Authorized domains".

- [ ] **Step 3: Zaczytać dane początkowe**

Run: `GOOGLE_APPLICATION_CREDENTIALS=klucz.json node scripts/seed.mjs`
Expected: kolekcje `events` i `books` wypełnione.

- [ ] **Step 4: Zbudować i wdrożyć obraz (jak w `desiderata-deploy`)**

Run:
```bash
TAG="europe-central2-docker.pkg.dev/desiderata-499313/cloud-run-source-deploy/desiderata:latest"
docker buildx build --platform linux/amd64 -t "$TAG" --push .
gcloud run deploy desiderata --image "$TAG" --region europe-central2
```
Expected: nowa rewizja serwuje stronę z auth.

- [ ] **Step 5: Smoke test na żywo + nadać admina**

Zarejestruj konto, zweryfikuj e-mail, nadaj sobie admina (`scripts/set-admin.mjs`), przeloguj się, sprawdź panel; zapisz się na wydarzenie i zarezerwuj książkę.

- [ ] **Step 6: Commit**

```bash
git add DEPLOY.md
git commit -m "docs: deploy reguł, dostawców auth i seed danych"
```

---

## Self-Review (autor planu)

**Spec coverage:**
- Tożsamość (e-mail+hasło + Google) → Task 7, 9. ✓
- Biblioteczka rezerwacja online → Task 5 (reguły), 12 (UI), 13 (admin potwierdza). ✓
- Zapisy do bazy + „moje zapisy" → Task 4, 10, 11. ✓
- Panel admina → Task 13. ✓
- Firebase, frontend statyczny → Task 1, 6, 7, build.mjs. ✓
- Weryfikacja e-mail wymagana → reguły Task 4/5, UI Task 11/12. ✓
- Admin przez custom claim → Task 14; reguły `isAdmin()`. ✓
- RODO/Polityka Prywatności → Task 15. ✓
- Wydarzenia vs mityngi (schedule statyczny) → Task 11 (zostawia `schedule`). ✓

**Placeholder scan:** `config.js` ma `TU_WKLEIC_Z_KONSOLI` — to świadomy, wymagany input z konsoli (Task 6 Step 1), nie luka w planie. Reszta bez TODO.

**Type consistency:** Kształt usera `{uid,email,displayName,emailVerified,isAdmin}` spójny (Task 7/8/10/13). API `DData` nazwane jednakowo w Task 7 i konsumentach (11/12/13). Statusy rezerwacji `pending|borrowed|returned` spójne (reguły Task 5, UI Task 10/13).

**Uwaga wykonawcza:** projekt nie jest jeszcze repo git — przed Task 1 commit wymaga `git init` (za zgodą użytkownika).
