import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { assertFails, assertSucceeds } from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { makeEnv, ctx } from "./helpers.mjs";

let env;
before(async () => { env = await makeEnv(); });
after(async () => { await env.cleanup(); });

// [I1] właściciel NIE może podnieść swojej roli
test("[I1] właściciel nie może podnieść swojej roli", async () => {
  await env.withSecurityRulesDisabled(async (c) => {
    await setDoc(doc(c.firestore(), "users/u1"),
      { displayName: "Ala", email: "a@x.pl", role: "user", createdAt: 1 });
  });
  const me = ctx(env, { sub: "u1", email_verified: true });
  await assertFails(updateDoc(doc(me, "users/u1"), { role: "admin" }));
});

// [I2] poprawny create profilu przez właściciela; create z extra kluczem odrzucone
test("[I2] właściciel może stworzyć poprawny profil; z extra kluczem odrzucone", async () => {
  const me = ctx(env, { sub: "u3", email_verified: true });
  await assertSucceeds(setDoc(doc(me, "users/u3"),
    { displayName: "X", email: "x@x.pl", role: "user", createdAt: 1 }));
  const me2 = ctx(env, { sub: "u4", email_verified: true });
  await assertFails(setDoc(doc(me2, "users/u4"),
    { displayName: "Y", email: "y@x.pl", role: "user", createdAt: 1, extra: true }));
});

// [M3] admin MOŻE czytać cudzy profil
test("[M3] admin może czytać cudzy profil", async () => {
  await env.withSecurityRulesDisabled(async (c) => {
    await setDoc(doc(c.firestore(), "users/u1"),
      { displayName: "Ala", email: "a@x.pl", role: "user", createdAt: 1 });
  });
  const adminCtx = ctx(env, { sub: "a1", email_verified: true, admin: true });
  await assertSucceeds(getDoc(doc(adminCtx, "users/u1")));
});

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
