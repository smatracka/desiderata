# Konta użytkowników — rejestracja, logowanie, zapisy i rezerwacje

Data: 2026-06-21
Status: zatwierdzony projekt (przed planem implementacji)

## Cel

Dodać do strony Desiderata konta użytkowników. Po założeniu konta i weryfikacji
e-mail użytkownik może:
1. zapisywać się na wydarzenia/warsztaty (zapis trwały w bazie, z widokiem
   „moje zapisy"),
2. rezerwować książki z biblioteczki online (status śledzony w bazie).

Klub (admin) zarządza zapisami, rezerwacjami, wydarzeniami i książkami z panelu
w aplikacji.

## Decyzje (zatwierdzone)

- **Tożsamość konta:** pełne konto (imię + e-mail) ORAZ logowanie Google.
- **Biblioteczka:** katalog publiczny; rezerwacja online dla zalogowanych; status
  w bazie; klub potwierdza wydanie/zwrot; użytkownik widzi swoje rezerwacje.
- **Zapisy:** zapis do bazy + „moje zapisy" (zastępuje `mailto`). Bez limitów miejsc.
- **Panel klubu:** pełny panel admina w aplikacji.
- **Backend:** Firebase (Auth + Firestore + Security Rules). Frontend pozostaje
  statyczny na Cloud Run — bez osobnego serwera.
- **Weryfikacja e-mail:** wymagana przed zapisem/rezerwacją.
- **Projekt Firebase:** włączony na istniejącym projekcie GCP `desiderata-499313`.

## Świadomy kompromis (prywatność / anonimowość)

Obecna strona celowo deklaruje „nie przechowujemy danych, brak bazy, możesz podać
sam pseudonim". Ta funkcja to odwraca — wprowadza bazę i dane osobowe. Decyzja
podjęta świadomie. Konsekwencje (RODO) ujęte w sekcji „Prywatność".

## Architektura

Frontend dalej statyczny (nginx na Cloud Run, pre-build esbuild — patrz
`build.mjs`, `DEPLOY.md`). Dochodzi **jeden bundlowany moduł** warstwy auth/danych:

- Źródła w `app/firebase/` (np. `config.js`, `auth.js`, `db.js`, `index.js`).
- Budowany przez esbuild z `bundle: true` (Firebase JS SDK z npm — całość ląduje
  w bundlu, więc nadal self-contained, bez zależności od CDN w runtime).
- Moduł wystawia API na `window` (`window.DAuth`, `window.DData`), spójnie z
  obecnym wzorcem globali — istniejący kod UI korzysta z niego jak z `Icon`/`CONTENT`.
- Klucz konfiguracyjny Firebase jest publiczny z natury; bezpieczeństwo
  egzekwują Security Rules, nie ukrywanie klucza.

`build.mjs` rozszerzony: oprócz obecnego IIFE-concat istniejących plików, buduje
osobny bundel modułu Firebase i dołącza `<script>` w wygenerowanym `index.html`
(oraz w dev `Desiderata.html`).

## Model danych (Firestore)

- `users/{uid}` — `displayName`, `email`, `role` (`user`|`admin`), `createdAt`
- `events/{eventId}` — `title`, `description`, `startsAt`, `location`, `type`,
  `active`, `createdAt`. Zarządzane przez admina. **To są wydarzenia/warsztaty na
  które się zapisuje** (zastępują statyczną listę `workshops` z `app/content.js`).
  Cykliczny harmonogram mityngów (`schedule` w `content.js`) pozostaje statyczny i
  czysto informacyjny — NIE zapisuje się na niego.
- `signups/{signupId}` — `uid`, `eventId`, `displayName`, `createdAt`
- `books/{bookId}` — `title`, `author`, `category`, `status`
  (`available`|`reserved`|`borrowed`). Migracja z `app/content.js` (`library`).
- `reservations/{reservationId}` — `uid`, `bookId`, `status`
  (`pending`|`borrowed`|`returned`), `createdAt`, `updatedAt`

## Uwierzytelnianie

- Rejestracja: e-mail + hasło, `displayName` = imię/pseudonim.
- Logowanie Google (OAuth provider Firebase).
- Reset hasła (wbudowany w Firebase Auth).
- **Weryfikacja e-mail wymagana** przed utworzeniem zapisu/rezerwacji
  (`emailVerified === true`).
- Rola admin: **custom claim** `admin: true` (w tokenie). Nadawany skryptem
  administracyjnym (Firebase Admin SDK), nie z poziomu klienta.

## Reguły bezpieczeństwa (zarys; egzekwują autoryzację)

- `events`, `books` — odczyt publiczny; zapis tylko `admin`.
- `users/{uid}` — odczyt/zapis tylko właściciel (`request.auth.uid == uid`);
  admin odczytuje wszystkie. Pole `role` nie może być podniesione przez klienta.
- `signups` — tworzenie/kasowanie własnego (`uid == request.auth.uid`) tylko gdy
  `request.auth.token.email_verified == true`; odczyt wszystkich tylko admin.
- `reservations` — tworzenie własnej (zweryfikowany e-mail); zmiana statusu na
  `borrowed`/`returned` tylko admin; użytkownik może anulować swoją `pending`.

## UI / strony

Routing hash (jak obecnie). Nowe trasy:

- `#/rejestracja`, `#/logowanie`, `#/reset-hasla`
- `#/konto` — „moje zapisy" + „moje rezerwacje", edycja profilu, usunięcie konta
- `#/admin` — panel (dostęp tylko dla `admin`)

Zmiany w istniejących widokach:

- **Header** — stan zalogowania (nazwa + wyloguj) zamiast/obok „Zapisz się".
- **RecruitmentPage / wydarzenia** — zamiast `mailto`: zapis do bazy dla
  zalogowanych i zweryfikowanych; dla gości CTA „zaloguj się, by się zapisać".
- **LibraryPage** — katalog publiczny + przycisk „Zarezerwuj" dla zalogowanych;
  status pozycji z bazy.
- **Panel admina** — listy zapisów i rezerwacji; potwierdzanie wydania/zwrotu;
  dodawanie/edycja wydarzeń i książek.

## Prywatność / RODO

Polityka Prywatności (`PrivacyPage` w `app/pages3.jsx`) wymaga przepisania:

- będzie baza danych i dane osobowe (imię, e-mail) — usunąć deklaracje „brak bazy";
- zgoda przy rejestracji + podstawa prawna przetwarzania;
- prawo dostępu, sprostowania i **usunięcia konta** (samoobsługowe);
- informacja o Google / Firebase (Google Cloud) jako podmiocie przetwarzającym;
- okres przechowywania danych.

## Hosting / build

- Cloud Run static bez zmian (patrz `desiderata-deploy`).
- `build.mjs` dokłada bundel modułu Firebase; `index.html`/`Desiderata.html`
  ładują go.
- Firebase włączone w projekcie `desiderata-499313`.

## Testy

- Reguły Firestore — testy jednostkowe na emulatorze
  (`@firebase/rules-unit-testing`): właściciel vs obcy vs admin; brak weryfikacji
  e-mail blokuje zapis/rezerwację; klient nie może podnieść sobie `role`.
- Ścieżka happy-path: rejestracja → weryfikacja → zapis na wydarzenie → widok w
  „moich zapisach"; rezerwacja książki → admin potwierdza wydanie → status
  `borrowed`.

## Poza zakresem (YAGNI)

- Limity miejsc / lista rezerwowa na wydarzeniach.
- Pliki do pobrania (e-booki/PDF) w biblioteczce.
- MFA/SAML, logowanie przez inne portale niż Google.
- Powiadomienia push; powiadomienia e-mail do klubu (admin widzi w panelu).
