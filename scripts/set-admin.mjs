import { initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

initializeApp(); // wymaga GOOGLE_APPLICATION_CREDENTIALS (klucz konta serwisowego)

const email = process.argv[2];

if (!email) {
  console.error("Użycie: node scripts/set-admin.mjs <email>");
  process.exit(1);
}

const user = await getAuth().getUserByEmail(email);
await getAuth().setCustomUserClaims(user.uid, { admin: true });
console.log(`Nadano admin: ${email} (${user.uid}). Użytkownik musi się przelogować.`);
