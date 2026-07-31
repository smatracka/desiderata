# Desiderata — nowe treści, edytory (aktualności/książki), wersja UA, CTA, belka logotypów

Data: 2026-07-31 · Status: zatwierdzony przez Zamawiającą (Sara)

## Cel

Strona ma odzwierciedlać obecny stan klubu (spotkania piątkowe w Klubie Zdrowia,
poszukiwanie lokalu), dać zarządowi możliwość samodzielnej edycji aktualności
i książek, działać w pełni po ukraińsku oraz spełniać wymogi promocji NOWEFIO
(belka ze wszystkimi logotypami w stopce).

## 1. Podmiany treści (PL)

- **Hero lead** (`content.js hero.lead`) →
  „Spotykamy się w każdy piątek o godz. 17:00. Klub Zdrowia w Ozimku,
  ul. Wyzwolenia 41, 46-040 Ozimek. Wstęp wolny. Zapraszamy osoby uzależnione,
  współuzależnione, DDA oraz wszystkich, którym bliska jest idea trzeźwego życia."
  (rozbite na akapity/linie w prezentacji).
- **Sekcja „O nas" na stronie głównej** (`intro`) → nagłówek
  „Szukamy lokalu na Klub Abstynenta!", treść o celu prowadzenia klubu otwartego
  codziennie, spotkaniach piątkowych do czasu pozyskania lokalu i prośbie
  o kontakt w sprawie lokalu. Dotychczasowe `intro.points` znikają.
- **Statystyki** (`stats`, używane na stronie głównej i „O nas"):
  30+ lat doświadczenia niektórych z nas z problemem uzależnienia ·
  3 strefy wsparcia: nowicjusz, rodzina, DDA ·
  15+ aktywnych członków stowarzyszenia.
  Pod statystykami linia: „Najbliższe spotkania: ul. Wyzwolenia 41, piątek godz. 17:00".
- **Harmonogram** (`schedule` + strona Harmonogram) → jedno cykliczne spotkanie:
  piątek 17:00, Klub Zdrowia w Ozimku, ul. Wyzwolenia 41 (zamiast fikcyjnego
  tygodniowego planu). Strona zachowuje układ, bez sortowania/filtrów, z adnotacją
  o poszukiwaniu lokalu.
- **Kontakt** — usunąć „Grupy wsparcia przez cały tydzień" → piątki 17:00,
  Wyzwolenia 41.

## 2. Sekcja „Potrzebujesz pomocy?"

Telefony (klikalne `tel:`): Zbyszek 792 473 599 · Piotrek 510 218 363 ·
po ukraińsku Ania 577 277 157. Wyeksponowana na stronie głównej i na stronie
Kontakt. Dane w `content.js` (`help.phones`).

## 3. CTA i podstrona wsparcia

Trzy przyciski: „Zostań członkiem stowarzyszenia", „Zapłać składkę",
„Przekaż darowiznę" → jedna podstrona `#/wsparcie` z trzema sekcjami
(kotwice): członkostwo (deklaracja / kontakt), składka i darowizna z danymi
do przelewu. **Numer konta = wyraźny placeholder** do uzupełnienia przez
Zamawiającego. Przyciski w paśmie CTA (CtaBand) i w stopce.

## 4. Edytor aktualności

- Nowa kolekcja Firestore `news`: `{ date (ISO), tag, title, excerpt, titleUa?, excerptUa?, createdAt }`.
- `DData`: listNews / createNews / updateNews / deleteNews.
- Reguły: `allow read: if true; allow create, update, delete: if isAdmin();`.
- Panel admina: zakładka „Aktualności" (dodawanie, edycja, usuwanie).
- Strona Aktualności i strona główna czytają z Firestore (koniec z `C.news`).
- Pola UA opcjonalne; brak → fallback na PL.

## 5. Edytor książek

- Rozszerzenie zakładki „Książki" o edycję istniejących pozycji
  (tytuł, autor, kategoria, status available/borrowed).
- Strona główna przełączona ze statycznego `C.library` na Firestore
  (spójnie z LibraryPage).

## 6. Wersja ukraińska (i18n)

- `content.js` → `window.CONTENT_ALL = { pl: {...}, ua: {...} }` o identycznej
  strukturze; helper wybiera język, brakujące pole spada do PL.
- Teksty zaszyte w komponentach (nawigacja, stopka, misja w „O nas", kontakt,
  prywatność, przyciski, komunikaty stron publicznych) przechodzą do contentu.
- Tłumaczenia UA wykonuje Claude; do weryfikacji przez Anię (adnotacja
  w commitcie/spec, nie na stronie). Baner „tłumaczenie w przygotowaniu" znika.
- Panel admina i strefa konta pozostają PL (nie są publiczne).
- Wybrane podejście: pełna struktura dwujęzyczna zamiast słownika `t('klucz')`
  (mniejszy refactor, zgodne z filozofią „wszystko w content.js") i zamiast
  osobnej strony `/ua` (brak duplikacji utrzymania).

## 7. Belka logotypów NOWEFIO w stopce

- Źródło: mail „loga w stopce strony" (Zbyszek, 29.07.2026), ZIP z 5 wariantami.
  Oryginały 8500×3478 w `assets-src/belki/` (poza buildem).
- Wersje web: `img/belka-kolor.png` (kolor, przezroczyste tło — jasny motyw),
  `img/belka-biala.png` (biała, przezroczyste tło — ciemny motyw), szer. 2600 px.
- `LogoBar` w stopce renderuje belkę (obraz przełączany wg motywu) zamiast
  placeholderów. Logotypy: Komitet ds. Pożytku Publicznego, NIW, NOWEFIO,
  Kierunek NOWE FIO, OCWIP — komplet z belki, nic nie ucinamy.

## Poza zakresem

Płatności online (bramka), tłumaczenie panelu admina, edytor pozostałych treści
statycznych, zmiana adresu siedziby w stopce (zostaje Plac Wolności 6c/2 jako
adres rejestrowy).

## Testy / weryfikacja

- `npm run build` przechodzi; smoke-test kluczowych stron w obu językach
  i obu motywach.
- Reguły Firestore: publiczny odczyt `news`, zapis tylko admin (walidacja
  w emulatorze lub review reguł).
- Panel admina: CRUD aktualności i edycja książki end-to-end na emulatorze
  lub środowisku deweloperskim.
