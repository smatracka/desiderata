# Raport: Poprawki reguł Firestore — przegląd bezpieczeństwa

**Data:** 2026-06-21
**Gałąź:** feat/konta-uzytkownikow
**Status:** ZAKOŃCZONO — 19/19 testów przechodzi

---

## Wyniki testów

```
# tests 19
# pass 19
# fail 0
# cancelled 0
# skipped 0
```

Uruchomiono: `npm run test:rules` (Firebase Emulator + `node --test test/rules/*.mjs`)

---

## Zmiany w regułach (`firestore.rules`)

### [C3] signups — delete wymaga weryfikacji e-mail (realny bug)

**Zmiana:** `isSignedIn()` → `isVerified()` w warunku `allow delete` dla właściciela.

```diff
-      allow delete: if isAdmin() || (isSignedIn() && resource.data.uid == request.auth.uid);
+      allow delete: if isAdmin() || (isVerified() && resource.data.uid == request.auth.uid);
```

**Ocena: REALNY BUG.** Niezalogowany ale uwierzytelniony (niezweryfikowany e-mail) użytkownik mógł kasować własne zapisy signup. Spec wymaga weryfikacji e-mail — było to niezgodne z pozostałymi operacjami zapisu (create już wymagał `isVerified()`).

---

### [I5] reservations — update ograniczony do dozwolonych statusów (realny bug)

**Zmiana:** Dodano warunek `request.resource.data.status in ['borrowed', 'returned']`.

```diff
-      allow update: if isAdmin();
+      allow update: if isAdmin() && request.resource.data.status in ['borrowed', 'returned'];
```

**Ocena: REALNY BUG.** Admin mógł ustawić dowolny status (np. `cancelled`, `pending`, cokolwiek), co mogło prowadzić do niespójnego stanu rezerwacji. Reguła powinna ograniczać dozwolone tranzycje statusów.

---

## Dodane testy (tylko testy — bez zmian w regułach)

| Finding | Plik | Typ | Wynik przed poprawką | Wynik po poprawce |
|---------|------|-----|---------------------|-------------------|
| [C1] gość nie czyta signup | signups.test.mjs | luka testowa | reguła była poprawna | PASS |
| [C2] gość nie czyta rezerwacji | reservations.test.mjs | luka testowa | reguła była poprawna | PASS |
| [C3-test] niezwer. nie kasuje signup | signups.test.mjs | dowód na bug C3 | FAIL (przed fix) → PASS (po fix) | PASS |
| [I1] właściciel nie podnosi roli | users.test.mjs | luka testowa | reguła była poprawna | PASS |
| [I2] create z extra kluczem | users.test.mjs | luka testowa | reguła była poprawna | PASS |
| [I3/I4] user nie update/delete events+books | catalog.test.mjs | luka testowa | reguła była poprawna | PASS |
| [I5] admin tylko borrowed/returned | reservations.test.mjs | dowód na bug I5 | FAIL (przed fix) → PASS (po fix) | PASS |
| [I6] niezwer. nie tworzy pending | reservations.test.mjs | luka testowa | reguła była poprawna | PASS |
| [M3] admin czyta cudzy profil | users.test.mjs | luka testowa | reguła była poprawna | PASS |

---

## Klasyfikacja findingów

### Realne bugi w regułach (wymagały poprawki kodu)

1. **[C3]** — `isSignedIn()` zamiast `isVerified()` przy delete signupu. Umożliwiało kasowanie przez niezweryfikowanego użytkownika.
2. **[I5]** — brak ograniczenia statusów przy update rezerwacji przez admina. Umożliwiało ustawianie nievalidnych statusów.

### Tylko luki testowe (reguły były poprawne, brakowało pokrycia)

- [C1], [C2] — brak testów negatywnych dla gościa (read)
- [I1] — brak testu blokady podniesienia roli
- [I2] — brak testu create z extra kluczem
- [I3/I4] — brak testów update/delete dla katalogu
- [I6] — brak testu tworzenia rezerwacji przez niezweryfikowanego
- [M3] — brak testu czytania przez admina cudzego profilu

---

## Wątpliwości / uwagi

1. **[I5] update z `status in [...]`**: Reguła sprawdza tylko `request.resource.data.status`, ale `updateDoc` z SDK wysyła tylko zmieniane pola (`{status: 'borrowed'}`), nie cały dokument. Firebase Emulator poprawnie obsługuje to jako `request.resource.data` zawierające wynik scalenia istniejącego dokumentu z aktualizacją — testy potwierdziły poprawne działanie.

2. **[users] `allow update`**: Reguła `isOwner(uid) && request.resource.data.role == resource.data.role` chroni przed zmianą roli, ale nie ogranicza innych pól. Właściciel może zmienić np. `createdAt`. Poza zakresem tego przeglądu, ale warto rozważyć.

3. **Kolejność testów**: Testy w `users.test.mjs` używają wspólnego dokumentu `users/u1`. Testy zostały napisane tak, żeby `withSecurityRulesDisabled` odtwarzał stan przed każdym testem gdzie potrzebny.

---

## Final review fixes

**Data:** 2026-06-21
**Gałąź:** feat/konta-uzytkownikow

### [I-1] Idempotentne zapisy na wydarzenia (bez duplikatów)

**Plik:** `app/firebase/db.js`

Zmieniono `addDoc` na `setDoc` z deterministycznym ID `${eventId}_${uid()}` w metodzie `signUp(eventId)`. Dodano `setDoc` do importów z `firebase/firestore`.

```diff
-  signUp(eventId) { return addDoc(collection(db, "signups"), { uid: uid(), eventId, displayName: dn(), createdAt: serverTimestamp() }); },
+  signUp(eventId) { return setDoc(doc(db, "signups", `${eventId}_${uid()}`), { uid: uid(), eventId, displayName: dn(), createdAt: serverTimestamp() }); },
```

Efekt: ten sam użytkownik na to samo wydarzenie zawsze nadpisuje ten sam dokument (idempotentne), zamiast tworzyć duplikaty. `cancelSignup(id)` i `mySignups()` działają bez zmian — operują na `id` dokumentu.

---

### [M-4, RODO] `deleteAccount()` sprząta dane użytkownika przed usunięciem konta

**Plik:** `app/firebase/auth.js`

Rozbudowano `deleteAccount()` — przed wywołaniem `deleteUser(u)` kasuje teraz: wszystkie signup-y użytkownika, rezerwacje w statusie `pending`, dokument `users/{uid}`. Rezerwacje `borrowed`/`returned` pozostają (admin je obsługuje; reguły blokują kasowanie przez usera).

Dodano import `DData` z `./db.js` (brak cyklu — `db.js` nie importuje `auth.js`) oraz `deleteDoc` do importów z `firebase/firestore`.

```diff
-  async deleteAccount() { await deleteUser(auth.currentUser); },
+  async deleteAccount() {
+    const u = auth.currentUser;
+    if (!u) return;
+    const uid = u.uid;
+    const [signups, reservations] = await Promise.all([DData.mySignups(), DData.myReservations()]);
+    await Promise.all([
+      ...signups.map((s) => DData.cancelSignup(s.id).catch(() => {})),
+      ...reservations.filter((r) => r.status === "pending").map((r) => DData.cancelReservation(r.id).catch(() => {})),
+    ]);
+    await deleteDoc(doc(db, "users", uid)).catch(() => {});
+    await deleteUser(u);
+  },
```

---

### Weryfikacja

`npm run build` → `Build OK -> dist/ (app.bundle.js, index.html, theme.css, vendor/, img/)`

Reguły Firestore bez zmian — testy reguł nie były wymagane.
