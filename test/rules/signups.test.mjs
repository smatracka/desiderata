import { test, before, after } from "node:test";
import { assertFails, assertSucceeds } from "@firebase/rules-unit-testing";
import { doc, setDoc, getDoc, deleteDoc } from "firebase/firestore";
import { makeEnv, ctx } from "./helpers.mjs";

let env;
before(async () => { env = await makeEnv(); });
after(async () => { await env.cleanup(); });

// [C1] gość (niezalogowany) NIE może czytać signup
test("[C1] gość nie może czytać signup", async () => {
  await env.withSecurityRulesDisabled(async (c) => {
    await setDoc(doc(c.firestore(), "signups/s4-c1"), { uid: "u1", eventId: "e1", displayName: "A", createdAt: 1 });
  });
  const guest = ctx(env, undefined);
  await assertFails(getDoc(doc(guest, "signups/s4-c1")));
});

// [C3-test] zalogowany NIEzweryfikowany właściciel NIE może skasować własnego signup
test("[C3] niezweryfikowany właściciel nie może skasować własnego signup", async () => {
  await env.withSecurityRulesDisabled(async (c) => {
    await setDoc(doc(c.firestore(), "signups/s-c3"), { uid: "u3", eventId: "e1", displayName: "A", createdAt: 1 });
  });
  const unverified = ctx(env, { sub: "u3", email_verified: false });
  await assertFails(deleteDoc(doc(unverified, "signups/s-c3")));
});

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
