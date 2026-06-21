# Deploy — Desiderata na Cloud Run

## Dwa tryby projektu

| Tryb | Pliki | Do czego |
|------|-------|----------|
| **Dev** | `Desiderata.html` + `app/*` | Edycja / podgląd (React + Babel transpilowane w przeglądarce, jak w Claude Design). Serwować przez dowolny statyczny serwer. |
| **Produkcja** | `npm run build` → `dist/` | Zminifikowany bundle, **bez Babela w przeglądarce**, React/ReactDOM dołączone lokalnie (bez CDN). To trafia na Cloud Run. |

Źródłem prawdy są pliki w `app/`. `build.mjs` składa je w `dist/app.bundle.js`.

## Build produkcyjny (lokalnie)
```bash
npm install
npm run build          # -> dist/
# podgląd:
cd dist && python3 -m http.server 8080   # http://localhost:8080/
```

## Test kontenera lokalnie
```bash
docker build -t desiderata .
docker run --rm -e PORT=8080 -p 8080:8080 desiderata   # http://localhost:8080/
```
`Dockerfile` jest wielostopniowy: Node buduje `dist/`, nginx je serwuje.

## Deploy na Cloud Run
Wymagania: `gcloud auth login`, `gcloud config set project TWOJ_PROJECT_ID`,
oraz włączone API:
```bash
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
```
Deploy ze źródła (Cloud Build sam zbuduje wielostopniowy Dockerfile):
```bash
gcloud run deploy desiderata \
  --source . \
  --region europe-central2 \
  --allow-unauthenticated \
  --port 8080
```
`europe-central2` = Warszawa. `--allow-unauthenticated` = strona publiczna.

## Nadanie roli admin

Aby nadać użytkownikowi rolę administratora (custom claim `admin: true`):

1. **Pobierz klucz konta serwisowego Firebase:**
   - Otwórz [Firebase Console](https://console.firebase.google.com)
   - Projekt → Project settings → **Service accounts**
   - Kliknij **Generate new private key**
   - Pobierz JSON (`key.json` lub podobnie)

2. **Uruchom skrypt:**
   ```bash
   GOOGLE_APPLICATION_CREDENTIALS=/ścieżka/do/key.json node scripts/set-admin.mjs nazwa@example.com
   ```
   Skrypt:
   - Znalezienie użytkownika po e-mailu
   - Ustawianie custom claim `{ admin: true }`
   - Wypisanie UID i potwierdzenia

3. **Ważne:** Użytkownik musi się **przelogować**, by claim trafił do ID token.
   Aż do wylogowania, będzie miał stary token bez uprawnienia admin.

## Uwagi
- Strona jest w pełni samowystarczalna — **brak zależności od CDN w runtime**
  (React/ReactDOM lokalnie, fonty lokalnie). Sprawdzone renderem przy całkowicie
  zablokowanym ruchu zewnętrznym.
- **Fonty** (Newsreader, Source Sans 3, Spectral; podzbiory latin + latin-ext dla
  polskich znaków) są zwendorowane w `app/fonts/` i ładowane lokalnie przez
  `app/fonts/fonts.css`. Wygenerowane jednorazowo skryptem `vendor-fonts.mjs`
  (wymaga sieci; wynik jest w repo). Ponowne pobranie: `node vendor-fonts.mjs`.
- `img/4.svg` jest nieużywany i pomijany w obrazie (`.dockerignore`).
- `node_modules/` i `dist/` są w `.gitignore` (generowane przez build).
