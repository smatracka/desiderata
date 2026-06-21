import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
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
  { title: "Wytrwać w trzeźwości", author: "Terry Gorski", category: "Nawroty", status: "borrowed" },
  { title: "Toksyczni rodzice", author: "Susan Forward", category: "DDA", status: "available" },
  { title: "Zrozumieć współuzależnienie", author: "Pia Mellody", category: "Al-Anon", status: "available" },
  { title: "Dorosłe Dzieci Alkoholików", author: "Janet G. Woititz", category: "DDA", status: "borrowed" },
  { title: "Codzienne refleksje", author: "Wspólnota AA", category: "Codzienność", status: "available" },
  { title: "Drugie życie. O wychodzeniu z nałogu", author: "praca zbiorowa", category: "Świadectwa", status: "available" },
  { title: "Granice. Kiedy mówić TAK, jak mówić NIE", author: "Cloud, Townsend", category: "Al-Anon", status: "borrowed" },
];

for (const e of events) await db.collection("events").add(e);
for (const b of books) await db.collection("books").add(b);
console.log("seed OK");
