import { test, before, after } from "node:test";
import { assertFails, assertSucceeds } from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { makeEnv, ctx } from "./helpers.mjs";

let env;
before(async () => { env = await makeEnv(); });
after(async () => { await env.cleanup(); });

test("news: każdy czyta; pisze tylko admin", async () => {
  await env.withSecurityRulesDisabled(async (c) => {
    await setDoc(doc(c.firestore(), "news/n1"), { date: "2026-07-31", tag: "Komunikat", title: "T", excerpt: "E" });
  });
  const guest = ctx(env, undefined);
  const user = ctx(env, { sub: "u1", email_verified: true });
  const admin = ctx(env, { sub: "a1", email_verified: true, admin: true });

  await assertSucceeds(getDoc(doc(guest, "news/n1")));
  await assertFails(setDoc(doc(user, "news/n2"), { title: "X" }));
  await assertFails(updateDoc(doc(user, "news/n1"), { title: "Y" }));
  await assertFails(deleteDoc(doc(user, "news/n1")));
  await assertSucceeds(setDoc(doc(admin, "news/n2"), { date: "2026-08-01", tag: "T", title: "X", excerpt: "E" }));
  await assertSucceeds(updateDoc(doc(admin, "news/n1"), { title: "Y" }));
  await assertSucceeds(deleteDoc(doc(admin, "news/n1")));
});
