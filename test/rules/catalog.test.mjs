import { test, before, after } from "node:test";
import { assertFails, assertSucceeds } from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { makeEnv, ctx } from "./helpers.mjs";

let env;
before(async () => { env = await makeEnv(); });
after(async () => { await env.cleanup(); });

// [I3/I4] zwykły user NIE może updateDoc ani deleteDoc events i books; admin MOŻE
test("[I3/I4] user nie może update/delete events i books; admin może", async () => {
  await env.withSecurityRulesDisabled(async (c) => {
    const db = c.firestore();
    await setDoc(doc(db, "events/e-i3"), { title: "Warsztat", active: true });
    await setDoc(doc(db, "books/b-i4"), { title: "Ksiazka", status: "available" });
  });
  const user = ctx(env, { sub: "u1", email_verified: true });
  const admin = ctx(env, { sub: "a1", email_verified: true, admin: true });

  // events: user nie może
  await assertFails(updateDoc(doc(user, "events/e-i3"), { title: "Zmiana" }));
  await assertFails(deleteDoc(doc(user, "events/e-i3")));
  // events: admin może
  await assertSucceeds(updateDoc(doc(admin, "events/e-i3"), { title: "Zmiana" }));
  await assertSucceeds(deleteDoc(doc(admin, "events/e-i3")));

  // books: user nie może
  await assertFails(updateDoc(doc(user, "books/b-i4"), { title: "Zmiana" }));
  await assertFails(deleteDoc(doc(user, "books/b-i4")));
  // books: admin może
  await assertSucceeds(updateDoc(doc(admin, "books/b-i4"), { title: "Zmiana" }));
  await assertSucceeds(deleteDoc(doc(admin, "books/b-i4")));
});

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
