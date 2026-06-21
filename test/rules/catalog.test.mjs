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
