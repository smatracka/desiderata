import { test, before, after } from "node:test";
import { assertFails, assertSucceeds } from "@firebase/rules-unit-testing";
import { doc, setDoc, getDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { makeEnv, ctx } from "./helpers.mjs";

let env;
before(async () => { env = await makeEnv(); });
after(async () => { await env.cleanup(); });

// [C2] gość NIE może czytać rezerwacji
test("[C2] gość nie może czytać rezerwacji", async () => {
  await env.withSecurityRulesDisabled(async (c) => {
    await setDoc(doc(c.firestore(), "reservations/r-c2"), { uid: "u1", bookId: "b1", status: "pending", createdAt: 1 });
  });
  const guest = ctx(env, undefined);
  await assertFails(getDoc(doc(guest, "reservations/r-c2")));
});

// [I5] admin może ustawiać tylko status 'borrowed' lub 'returned'
test("[I5] admin może update tylko na borrowed/returned, inne statusy odrzucone", async () => {
  await env.withSecurityRulesDisabled(async (c) => {
    await setDoc(doc(c.firestore(), "reservations/r-i5"), { uid: "u1", bookId: "b1", status: "pending", createdAt: 1 });
  });
  const admin = ctx(env, { sub: "a1", email_verified: true, admin: true });
  await assertSucceeds(updateDoc(doc(admin, "reservations/r-i5"), { status: "borrowed" }));
  await assertSucceeds(updateDoc(doc(admin, "reservations/r-i5"), { status: "returned" }));
  await assertFails(updateDoc(doc(admin, "reservations/r-i5"), { status: "cancelled" }));
});

// [I6] zalogowany NIEzweryfikowany NIE może utworzyć rezerwacji pending
test("[I6] niezweryfikowany nie może utworzyć rezerwacji pending", async () => {
  const unverified = ctx(env, { sub: "u5", email_verified: false });
  await assertFails(setDoc(doc(unverified, "reservations/r-i6"),
    { uid: "u5", bookId: "b1", status: "pending", createdAt: 1 }));
});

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
    const db = c.firestore();
    await setDoc(doc(db, "reservations/r3"), { uid: "u1", bookId: "b3", status: "pending", createdAt: 1 });
    await setDoc(doc(db, "reservations/r4"), { uid: "u9", bookId: "b4", status: "pending", createdAt: 1 });
  });
  const u = ctx(env, { sub: "u1", email_verified: true });
  await assertSucceeds(deleteDoc(doc(u, "reservations/r3")));
  await assertFails(deleteDoc(doc(u, "reservations/r4")));
});
