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
