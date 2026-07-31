# Nowe treści, edytory (aktualności/książki), wersja UA, CTA, belka — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Strona odzwierciedla obecny stan klubu (piątki 17:00, poszukiwanie lokalu), zarząd może edytować aktualności i książki z panelu, całość działa po polsku i ukraińsku, a w stopce jest belka logotypów NOWEFIO.

**Architecture:** SPA bez bundlera modułów — pliki `app/*.jsx` sklejane przez `build.mjs` (esbuild, JSX → `React.createElement`), komunikacja między plikami wyłącznie przez `window.*`. Dane dynamiczne w Firestore przez `window.DData` (`app/firebase/db.js`, osobny bundle). Treści statyczne w `app/content.js` jako `window.CONTENT`; i18n = dwa pełne drzewa treści (PL/UA) + deep-merge z fallbackiem do PL.

**Tech Stack:** React 18 (UMD, globalny), Firebase Firestore 10, esbuild, testy reguł: `node --test` + `@firebase/rules-unit-testing` (emulator).

## Global Constraints

- Spec: `docs/superpowers/specs/2026-07-31-tresci-edytory-ua-design.md`.
- Branch roboczy: `feat/konta-uzytkownikow` (tam jest cała niezmergowana praca — kontynuujemy na nim).
- Żadnych nowych zależności npm; żadnych importów ES między plikami `app/*.jsx` (tylko `window.*`); wyjątek: `app/firebase/*` używa importów (osobny bundle).
- Weryfikacja UI: `npm run build` musi przechodzić po każdym tasku (brak testów jednostkowych UI w repo).
- Weryfikacja reguł: `npm run test:rules` (wymaga emulatora — odpala go sam przez `emulators:exec`).
- Teksty PL kopiować dokładnie jak w spec (sekcja „Podmiany treści").
- Telefony: Zbyszek 792 473 599 · Piotrek 510 218 363 · po ukraińsku Ania 577 277 157.
- Numer konta = placeholder `„numer konta zostanie podany wkrótce"` — NIE wymyślać numeru.
- Commity po polsku, prefiksy feat/fix/docs, stopka `Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>`.

## File Structure

- `app/content.js` — jedyne źródło treści statycznych; po Task 6: `window.CONTENT_ALL = { pl, ua }` + `window.setContentLang`.
- `app/components.jsx` — Header, Footer, LogoBar, CookieBar (belka, nowe linki stopki, stringi z contentu).
- `app/home.jsx` — HomePage (hero, „Szukamy lokalu", staty + notka, sekcja pomocy, aktualności/biblioteczka z Firestore), CtaBand (+3 przyciski), NOWE: HelpBand.
- `app/pages2.jsx` — AboutPage (tytuł z contentu), SchedulePage (przepisana na piątki), LibraryPage, NewsPage (Firestore).
- `app/pages3.jsx` — ContactPage (piątki + telefony), PrivacyPage, NOWE: SupportPage (`#/wsparcie`).
- `app/admin.jsx` — zakładka „aktualnosci" (NewsAdmin), edycja w BooksAdmin.
- `app/firebase/db.js` — CRUD `news`.
- `firestore.rules` + `test/rules/news.test.mjs` — reguły kolekcji `news`.
- `app/main.jsx` — routing `#/wsparcie`, podpięcie języka do treści.
- `app/theme.css` — style belki (`.belka-img`), drobne style sekcji pomocy.

---

### Task 1: Nowe treści PL (hero, „Szukamy lokalu", staty, harmonogram, kontakt)

**Files:**
- Modify: `app/content.js` (sekcje `hero`, `intro`, `stats`, `schedule`; nowe `statsNote`, `meeting`, `help`)
- Modify: `app/home.jsx` (sekcja O NAS → lokal, staty + notka, zajawka harmonogramu)
- Modify: `app/pages2.jsx:109-158` (AboutPage — tytuł z contentu), `app/pages2.jsx:160-220` (SchedulePage)
- Modify: `app/pages3.jsx:54` (ContactPage — wiersz „Spotkania")

**Interfaces:**
- Produces: `C.intro = { eyebrow, title, body, appeal }` (bez `points`!), `C.stats` (3 pozycje), `C.statsNote` (string), `C.meeting = { day, time, place, addr, note }`, `C.help = { title, lead, phones: [{ name, tel, label, note? }] }`, `C.schedule` (1 pozycja). Task 2 używa `C.help`, Task 6 przenosi wszystko do drzewa `pl`.

- [ ] **Step 1: Podmień treści w `app/content.js`**

```js
  hero: {
    poem: "Krocz spokojnie wśród zgiełku i pośpiechu — pamiętaj, jaki spokój można znaleźć w ciszy.",
    poemCite: "Desiderata · Max Ehrmann, 1927",
    title: "Jest miejsce, gdzie można odetchnąć.",
    lead: "Spotykamy się w każdy piątek o godz. 17:00 — Klub Zdrowia w Ozimku, ul. Wyzwolenia 41, 46-040 Ozimek. Wstęp wolny. Zapraszamy osoby uzależnione, współuzależnione, DDA oraz wszystkich, którym bliska jest idea trzeźwego życia.",
    ctaPrimary: "Znajdź wsparcie dla siebie",
    ctaSecondary: "Zobacz szczegóły spotkań",
  },

  intro: {
    eyebrow: "Szukamy lokalu",
    title: "Szukamy lokalu na Klub Abstynenta!",
    body: "Naszym celem jest prowadzenie Klubu Abstynenta otwartego codziennie — miejsca, w którym każdego dnia można znaleźć wsparcie, rozmowę i bezpieczną, trzeźwą przestrzeń. Obecnie poszukujemy odpowiedniego lokalu na terenie Ozimka. Do czasu jego pozyskania spotykamy się w każdy piątek o godz. 17:00 w Klubie Zdrowia w Ozimku, ul. Wyzwolenia 41.",
    appeal: "Jeśli wiesz o lokalu, który mógłby służyć naszej społeczności, lub chcesz pomóc w jego pozyskaniu — skontaktuj się z nami.",
  },

  stats: [
    { num: "30+", lbl: "lat doświadczenia niektórych z nas z problemem uzależnienia" },
    { num: "3", lbl: "strefy wsparcia: nowicjusz, rodzina, DDA" },
    { num: "15+", lbl: "aktywnych członków stowarzyszenia" },
  ],
  statsNote: "Najbliższe spotkania: ul. Wyzwolenia 41, piątek godz. 17:00",

  meeting: {
    day: "Piątek",
    time: "17:00",
    place: "Klub Zdrowia w Ozimku",
    addr: "ul. Wyzwolenia 41, 46-040 Ozimek",
    note: "Wstęp wolny. Zapraszamy osoby uzależnione, współuzależnione, DDA oraz wszystkich, którym bliska jest idea trzeźwego życia.",
  },

  help: {
    title: "Potrzebujesz pomocy?",
    lead: "Zadzwoń — po drugiej stronie jest ktoś, kto rozumie.",
    phones: [
      { name: "Zbyszek", tel: "792473599", label: "792 473 599" },
      { name: "Piotrek", tel: "510218363", label: "510 218 363" },
      { name: "Ania", tel: "577277157", label: "577 277 157", note: "po ukraińsku" },
    ],
  },

  schedule: [
    { day: "Piątek", dayN: 5, time: "17:00", group: "Spotkanie Klubu Abstynenta", zone: "Spotkanie otwarte", room: "Klub Zdrowia, ul. Wyzwolenia 41" },
  ],
```

Usuń pole `intro.points` całkowicie.

- [ ] **Step 2: `app/home.jsx` — sekcja O NAS (linie 53-61)**

Zamień blok `<Reveal>` z eyebrow/title/body/tick-list na:

```jsx
            <Reveal>
              <p className="eyebrow" style={{ marginBottom: 22 }}>{C.intro.eyebrow}</p>
              <h2 className="display-l" style={{ marginBottom: 24 }}>{C.intro.title}</h2>
              <p className="lead" style={{ marginBottom: 20, fontSize: "1.12rem" }}>{C.intro.body}</p>
              <p className="ink2" style={{ marginBottom: 32 }}>{C.intro.appeal}</p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <button className="btn" onClick={() => navigate("#/kontakt")}>Skontaktuj się z nami <Icon.arrow size={18} /></button>
                <button className="btn-link" onClick={() => navigate("#/o-nas")}>Poznaj naszą historię <Icon.arrow size={16} /></button>
              </div>
            </Reveal>
```

- [ ] **Step 3: `app/home.jsx` — notka pod statami (po pętli `C.stats.map`, linie 69-76)**

Pod `</div>` zamykającym `.stats` (wewnątrz `.wrap`) dodaj:

```jsx
          <p className="muted" style={{ textAlign: "center", marginTop: 20, fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "1.05rem" }}>{C.statsNote}</p>
```

- [ ] **Step 4: `app/home.jsx` — zajawka harmonogramu (linie 107-128)**

Nagłówek sekcji: eyebrow `"Spotkania"`, tytuł `"Najbliższe spotkanie."`, przycisk zostaje (`Pełny harmonogram` → `Szczegóły spotkań`). Karta bez zmian technicznych — `C.schedule.slice(0, 4)` wyrenderuje jedną pozycję; w wierszu dodaj `room`:

```jsx
                <span>{s.group}<span className="muted" style={{ display: "block", fontSize: 13 }}>{s.room}</span></span>
```

(zamiast samego `<span>{s.group}</span>`).

- [ ] **Step 5: `app/pages2.jsx` — AboutPage i SchedulePage**

AboutPage (linie 113-115): `title={C.intro.title}` zamiast hardcoded stringa; `lead={C.intro.body}` zostaje.

SchedulePage (linie 160-220): usuń sortowanie/filtry, przepisz na kartę pojedynczego spotkania + apel o lokal:

```jsx
/* ---------------- HARMONOGRAM (spotkania piątkowe) ---------------- */
function SchedulePage({ navigate }) {
  const C = window.CONTENT;
  const M = C.meeting;
  return (
    <main id="main" className="page">
      <PageHero eyebrow="Spotkania" crumb="Harmonogram" navigate={navigate}
        title="Spotykamy się w każdy piątek."
        lead={C.statsNote} />
      <section className="section">
        <div className="wrap wrap-narrow">
          <div className="card" style={{ textAlign: "center", padding: "clamp(36px,5vw,64px)" }}>
            <p className="eyebrow no-rule" style={{ justifyContent: "center", marginBottom: 18 }}>{M.day}</p>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(3rem,7vw,4.5rem)", lineHeight: 1 }}>{M.time}</p>
            <p className="lead" style={{ marginTop: 20 }}>{M.place}</p>
            <p className="ink2" style={{ marginTop: 6 }}>{M.addr}</p>
            <p className="muted" style={{ marginTop: 20, maxWidth: "48ch", marginInline: "auto" }}>{M.note}</p>
          </div>
          <div className="card" style={{ marginTop: 28, background: "var(--bg-2)" }}>
            <h2 className="display-m" style={{ fontSize: "1.3rem", marginBottom: 10 }}>{C.intro.title}</h2>
            <p className="ink2" style={{ marginBottom: 10 }}>{C.intro.body}</p>
            <p className="ink2">{C.intro.appeal}</p>
            <button className="btn-link" style={{ marginTop: 14 }} onClick={() => navigate("#/kontakt")}>Skontaktuj się z nami <Icon.arrow size={15} /></button>
          </div>
        </div>
      </section>
      <CtaBand navigate={navigate} />
    </main>
  );
}
```

Uwaga: `uS`/`uM` mogą przestać być używane w tym pliku — jeśli tak, usuń ich destrukturyzację na górze pliku (build wywali się na nieużytych? nie — ale ESLint-a nie ma; usuń dla porządku, o ile nie używa ich inna funkcja w pliku).

- [ ] **Step 6: `app/pages3.jsx:54` — ContactPage wiersz „Spotkania"**

```jsx
                <ContactRow icon="clock" title="Spotkania" lines={["Piątki o 17:00 — wstęp wolny", "Klub Zdrowia w Ozimku, ul. Wyzwolenia 41"]} action={() => navigate("#/harmonogram")} actionLabel="Szczegóły spotkań" />
```

- [ ] **Step 7: Build + smoke**

Run: `npm run build`
Expected: `Build OK -> dist/`. Otwórz `npm run serve` (albo tylko build) i sprawdź wzrokiem: hero, sekcję lokalu, staty z notką, harmonogram, kontakt.

- [ ] **Step 8: Commit**

```bash
git add app/content.js app/home.jsx app/pages2.jsx app/pages3.jsx
git commit -m "feat: nowe treści — piątkowe spotkania, apel o lokal, statystyki"
```

---

### Task 2: Sekcja „Potrzebujesz pomocy?" (telefony)

**Files:**
- Modify: `app/home.jsx` (nowy komponent `HelpBand`, montaż przed `<CtaBand />`)
- Modify: `app/pages3.jsx` (ContactPage — wiersz z telefonami)

**Interfaces:**
- Consumes: `C.help` z Task 1.
- Produces: `window.HelpBand` (komponent bez propsów) — używany w home i (Task 3) na SupportPage.

- [ ] **Step 1: Dodaj `HelpBand` w `app/home.jsx` (nad `CtaBand`)**

```jsx
/* wspólna sekcja telefonów pomocowych */
function HelpBand() {
  const C = window.CONTENT;
  return (
    <section className="section-sm" aria-label={C.help.title}>
      <div className="wrap">
        <div className="card" style={{ display: "flex", flexWrap: "wrap", gap: 28, alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ maxWidth: "38ch" }}>
            <h2 className="display-m" style={{ marginBottom: 8 }}>{C.help.title}</h2>
            <p className="ink2">{C.help.lead}</p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
            {C.help.phones.map((p) => (
              <a key={p.tel} href={`tel:+48${p.tel}`} className="card hoverable" style={{ textDecoration: "none", padding: "16px 22px", minWidth: 180 }}>
                <span style={{ display: "block", fontWeight: 600, color: "var(--ink)" }}>{p.name}{p.note ? <span className="muted" style={{ fontWeight: 400 }}> · {p.note}</span> : null}</span>
                <span style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 6, fontFamily: "var(--font-display)", fontSize: 20, color: "var(--ink)" }}><Icon.phone size={18} /> {p.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

Zamontuj w `HomePage` bezpośrednio przed `<CtaBand navigate={navigate} />` jako `<HelpBand />`; dopisz `HelpBand` do `Object.assign(window, { HomePage, CtaBand, HelpBand })`.

UWAGA: sprawdź, czy `Icon.phone` istnieje w `app/icons.jsx`. Jeśli nie — dodaj prostą słuchawkę w konwencji pliku (stroke, `size`, `sw`):

```jsx
  phone: (p) => <I {...p}><path d="M5 4c0 8 7 15 15 15l1-4-4-2-2 2c-3-1-5-3-6-6l2-2-2-4z" /></I>,
```

(dopasuj do faktycznego wzorca definicji ikon w `icons.jsx` — obejrzyj 2-3 istniejące wpisy zanim dodasz).

- [ ] **Step 2: ContactPage — telefony (po wierszu „E-mail", `app/pages3.jsx`)**

```jsx
                <ContactRow icon="phone" title="Telefony wsparcia" lines={C.help.phones.map((p) => `${p.name}${p.note ? ` (${p.note})` : ""}: ${p.label}`)} />
```

- [ ] **Step 3: Build + smoke**

Run: `npm run build`
Expected: OK; sekcja telefonów na stronie głównej i w kontakcie; linki `tel:+48…` działają.

- [ ] **Step 4: Commit**

```bash
git add app/home.jsx app/pages3.jsx app/icons.jsx
git commit -m "feat: sekcja „Potrzebujesz pomocy?” z telefonami wsparcia"
```

---

### Task 3: Przyciski CTA i podstrona `#/wsparcie`

**Files:**
- Modify: `app/content.js` (nowa sekcja `support`)
- Modify: `app/pages3.jsx` (nowy `SupportPage`)
- Modify: `app/main.jsx` (route `#/wsparcie` + anchor-scroll)
- Modify: `app/home.jsx` (CtaBand — 3 przyciski)
- Modify: `app/components.jsx` (stopka — linki wsparcia)

**Interfaces:**
- Consumes: `HelpBand` z Task 2.
- Produces: `window.SupportPage({ navigate, anchor })`; `C.support = { eyebrow, title, lead, account, accountNote, member: {title, body, cta}, fee: {title, body}, donation: {title, body} }`; route `#/wsparcie` oraz `#/wsparcie/czlonkostwo|skladka|darowizna`.

- [ ] **Step 1: `app/content.js` — sekcja `support`**

```js
  support: {
    eyebrow: "Wesprzyj nas",
    title: "Dołącz do nas albo wesprzyj naszą pracę.",
    lead: "Stowarzyszenie utrzymuje się ze składek członkowskich, darowizn i dotacji. Każda forma wsparcia przybliża nas do otwarcia Klubu Abstynenta dostępnego codziennie.",
    account: "numer konta zostanie podany wkrótce",
    accountNote: "W tytule przelewu wpisz odpowiednio: „składka członkowska” lub „darowizna na cele statutowe”.",
    member: {
      title: "Zostań członkiem stowarzyszenia",
      body: "Członkiem może zostać każdy, komu bliska jest idea trzeźwego życia. Przyjdź na piątkowe spotkanie albo napisz do nas — wypełnisz krótką deklarację członkowską i już jesteś z nami.",
      cta: "Napisz do nas w sprawie członkostwa",
    },
    fee: {
      title: "Zapłać składkę",
      body: "Składka członkowska to podstawa naszej codziennej działalności. Wpłać ją przelewem na konto stowarzyszenia.",
    },
    donation: {
      title: "Przekaż darowiznę",
      body: "Darowizna na cele statutowe wspiera prowadzenie klubu, biblioteczkę terapeutyczną i wydarzenia. Darowiznę można odliczyć od dochodu (art. 26 ust. 1 pkt 9 ustawy o PIT).",
    },
  },
```

- [ ] **Step 2: `SupportPage` w `app/pages3.jsx`**

```jsx
/* ---------------- WSPARCIE (członkostwo, składka, darowizna) ---------------- */
function SupportPage({ navigate, anchor }) {
  const C = window.CONTENT;
  const S = C.support;
  React.useEffect(() => {
    if (!anchor) return;
    requestAnimationFrame(() => {
      const el = document.getElementById(`wsparcie-${anchor}`);
      if (el) { const y = el.getBoundingClientRect().top + window.scrollY - 90; window.scrollTo({ top: y, behavior: "smooth" }); }
    });
  }, [anchor]);
  const Account = () => (
    <div className="card" style={{ background: "var(--bg-2)", marginTop: 18 }}>
      <p className="muted" style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>Konto do wpłat</p>
      <p style={{ fontFamily: "var(--font-display)", fontSize: 19 }}>{S.account}</p>
      <p className="muted" style={{ fontSize: 14, marginTop: 8 }}>{C.org.full}, {C.org.addr}</p>
      <p className="muted" style={{ fontSize: 14, marginTop: 4 }}>{S.accountNote}</p>
    </div>
  );
  return (
    <main id="main" className="page">
      <PageHero eyebrow={S.eyebrow} crumb="Wsparcie" navigate={navigate} title={S.title} lead={S.lead} />
      <section className="section">
        <div className="wrap wrap-narrow" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          <div className="card" id="wsparcie-czlonkostwo">
            <h2 className="display-m" style={{ marginBottom: 12 }}>{S.member.title}</h2>
            <p className="ink2" style={{ marginBottom: 18 }}>{S.member.body}</p>
            <a className="btn" href={`mailto:${C.org.email}?subject=${encodeURIComponent("Członkostwo w Stowarzyszeniu Desiderata")}`}>{S.member.cta} <Icon.arrow size={17} /></a>
          </div>
          <div className="card" id="wsparcie-skladka">
            <h2 className="display-m" style={{ marginBottom: 12 }}>{S.fee.title}</h2>
            <p className="ink2">{S.fee.body}</p>
            <Account />
          </div>
          <div className="card" id="wsparcie-darowizna">
            <h2 className="display-m" style={{ marginBottom: 12 }}>{S.donation.title}</h2>
            <p className="ink2">{S.donation.body}</p>
            <Account />
          </div>
        </div>
      </section>
      <HelpBand />
    </main>
  );
}
```

Dopisz `SupportPage` do `Object.assign(window, { ContactPage, PrivacyPage, SupportPage })`.

- [ ] **Step 3: Routing w `app/main.jsx` (przed fallbackiem `HomePage`)**

```jsx
  else if (route.startsWith("#/wsparcie")) {
    const anchor = route.split("/")[2];
    page = <SupportPage navigate={navigate} anchor={anchor} />;
  }
```

- [ ] **Step 4: CtaBand w `app/home.jsx` — trzy przyciski wsparcia**

Pod istniejącym divem z dwoma przyciskami (wewnątrz `position:relative`) dodaj:

```jsx
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 16 }}>
              <button className="btn btn-ghost" onClick={() => navigate("#/wsparcie/czlonkostwo")} style={{ color: "var(--on-ink)", borderColor: "color-mix(in srgb, var(--on-ink) 40%, transparent)" }}>Zostań członkiem stowarzyszenia</button>
              <button className="btn btn-ghost" onClick={() => navigate("#/wsparcie/skladka")} style={{ color: "var(--on-ink)", borderColor: "color-mix(in srgb, var(--on-ink) 40%, transparent)" }}>Zapłać składkę</button>
              <button className="btn btn-ghost" onClick={() => navigate("#/wsparcie/darowizna")} style={{ color: "var(--on-ink)", borderColor: "color-mix(in srgb, var(--on-ink) 40%, transparent)" }}>Przekaż darowiznę</button>
            </div>
```

- [ ] **Step 5: Stopka (`app/components.jsx`, kolumna „Klub")**

Po linku „Kontakt" dodaj:

```jsx
              <a onClick={go("#/wsparcie")}>Wesprzyj nas</a>
```

- [ ] **Step 6: Build + smoke**

Run: `npm run build`
Expected: OK. Kliknij 3 przyciski w CTA — scroll do właściwych sekcji; mailto działa; placeholder konta widoczny.

- [ ] **Step 7: Commit**

```bash
git add app/content.js app/pages3.jsx app/main.jsx app/home.jsx app/components.jsx
git commit -m "feat: podstrona wsparcia (członkostwo, składka, darowizna) + przyciski CTA"
```

---

### Task 4: Belka logotypów NOWEFIO w stopce

**Files:**
- Modify: `app/components.jsx:174-200` (LogoBar)
- Modify: `app/theme.css` (style `.belka-img`)
- Assets (już w repo): `img/belka-kolor.png`, `img/belka-biala.png`

**Interfaces:**
- Consumes: nic nowego. Produces: nic — czysto wizualne.

- [ ] **Step 1: Przepisz `LogoBar` w `app/components.jsx`**

```jsx
/* ---- belka logotypów NOWEFIO / NIW ---- */
function LogoBar() {
  const C = window.CONTENT;
  return (
    <div className="logos-bar">
      <div className="wrap">
        <p className="muted" style={{ fontSize: 13, marginBottom: 16, textAlign: "center" }}>
          Projekt „{C.org.project}” dofinansowany ze środków {C.org.fund}.
        </p>
        <img src="img/belka-kolor.png" className="belka-img belka-jasna" draggable="false"
          alt="Logotypy: Komitet do spraw Pożytku Publicznego, Narodowy Instytut Wolności — Centrum Rozwoju Społeczeństwa Obywatelskiego, Rządowy Program NOWEFIO na lata 2021–2030, Kierunek NOWE FIO, OCWIP. Sfinansowano ze środków Narodowego Instytutu Wolności w ramach Rządowego Programu NOWEFIO na lata 2021–2030." />
        <img src="img/belka-biala.png" className="belka-img belka-ciemna" draggable="false" alt="" aria-hidden="true" />
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Style w `app/theme.css` (przy istniejących stylach `.logos-bar`)**

```css
.belka-img { display: block; width: min(100%, 1040px); margin: 0 auto; height: auto; }
.belka-ciemna { display: none; }
[data-theme="dark"] .belka-jasna { display: none; }
[data-theme="dark"] .belka-ciemna { display: block; }
```

Jeśli w theme.css istnieją style `.logo-slot` / `.logos-row` używane tylko przez stary LogoBar — usuń je.

- [ ] **Step 3: Weryfikacja ścieżki obrazka w trybie dev**

Sprawdź, jak `Desiderata.html`/dev serwuje `img/` (jak `INK.logo` w `icons.jsx` — ta sama konwencja ścieżki względnej `img/...`). Build kopiuje cały `img/` do `dist/img/` (build.mjs:77), więc produkcja działa bez zmian.

- [ ] **Step 4: Build + smoke obu motywów**

Run: `npm run build`
Expected: OK. Jasny motyw → belka kolorowa; ciemny motyw (przełącznik w headerze) → belka biała; brak placeholderów „Miejsce na oficjalny logotyp".

- [ ] **Step 5: Commit**

```bash
git add app/components.jsx app/theme.css
git commit -m "feat: belka logotypów NOWEFIO w stopce (wariant jasny/ciemny)"
```

---

### Task 5: Kolekcja `news` — reguły (TDD) + CRUD w DData

**Files:**
- Modify: `firestore.rules` (match `/news/{newsId}`)
- Create: `test/rules/news.test.mjs`
- Modify: `app/firebase/db.js` (listNews/createNews/updateNews/deleteNews)

**Interfaces:**
- Produces: `window.DData.listNews(): Promise<Array<{id, date, tag, title, excerpt, titleUa?, excerptUa?}>>` (sortowane po `date` malejąco), `createNews(d)`, `updateNews(id, d)`, `deleteNews(id)`. Dokument: `date` = string ISO `"2026-07-31"`.

- [ ] **Step 1: Napisz failing test `test/rules/news.test.mjs`**

```js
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
```

- [ ] **Step 2: Uruchom testy — nowy test ma FAILować**

Run: `npm run test:rules`
Expected: `news: każdy czyta…` FAIL (brak reguły ⇒ admin też nie zapisze — `assertSucceeds` pada); reszta testów PASS.

- [ ] **Step 3: Dodaj regułę w `firestore.rules` (po bloku `books`)**

```
    match /news/{newsId} {
      allow read: if true;
      allow create, update, delete: if isAdmin();
    }
```

- [ ] **Step 4: Testy mają przejść**

Run: `npm run test:rules`
Expected: wszystkie PASS.

- [ ] **Step 5: CRUD w `app/firebase/db.js` (po sekcji books)**

```js
  // news
  async listNews() { return rows(await getDocs(query(collection(db, "news"), orderBy("date", "desc")))); },
  async createNews(d) { return (await addDoc(collection(db, "news"), { ...d, createdAt: serverTimestamp() })).id; },
  updateNews(id, d) { return updateDoc(doc(db, "news", id), d); },
  deleteNews(id) { return deleteDoc(doc(db, "news", id)); },
```

- [ ] **Step 6: Build + commit**

Run: `npm run build` — Expected: OK.

```bash
git add firestore.rules test/rules/news.test.mjs app/firebase/db.js
git commit -m "feat: kolekcja news — reguły bezpieczeństwa (testy) i CRUD w DData"
```

- [ ] **Step 7: Deploy reguł (żeby produkcyjna baza znała kolekcję przed wdrożeniem UI)**

Run: `npx firebase deploy --only firestore:rules`
Expected: `Deploy complete!`. Jeśli brak zalogowania (błąd auth) — pomiń, odnotuj w raporcie zadania, że reguły trzeba wdrożyć przed publikacją strony.

---

### Task 6: Edytor aktualności w panelu admina

**Files:**
- Modify: `app/admin.jsx` (zakładka „aktualnosci", komponent `NewsAdmin`)

**Interfaces:**
- Consumes: `DData.listNews/createNews/updateNews/deleteNews` z Task 5.
- Produces: zakładka admina; wzorzec edycji inline wykorzysta też Task 7 (BooksAdmin).

- [ ] **Step 1: Stan i zakładka w `AdminPage`**

W `AdminPage`: dodaj `const [news, setNews] = React.useState([]);`, w `useEffect` dopisz `window.DData.listNews().then(setNews);`, w liście zakładek dodaj `"aktualnosci"`, a przy renderze:

```jsx
      {tab === "aktualnosci" && <NewsAdmin news={news} reload={() => window.DData.listNews().then(setNews)} />}
```

(etykieta przycisku zakładki może pokazywać `t === "aktualnosci" ? "aktualności" : t`).

- [ ] **Step 2: Komponent `NewsAdmin` (w `app/admin.jsx`, obok BooksAdmin)**

```jsx
const NEWS_EMPTY = { date: "", tag: "", title: "", excerpt: "", titleUa: "", excerptUa: "" };
function NewsAdmin({ news, reload }) {
  const [f, setF] = React.useState(NEWS_EMPTY);
  const [editId, setEditId] = React.useState(null);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const save = async () => {
    if (!f.title || !f.date) return;
    if (editId) await window.DData.updateNews(editId, f);
    else await window.DData.createNews(f);
    setF(NEWS_EMPTY); setEditId(null); reload();
  };
  const startEdit = (n) => { setEditId(n.id); setF({ ...NEWS_EMPTY, ...n, id: undefined }); };
  return (<div>
    <div className="field"><label>Data</label><input type="date" value={f.date} onChange={set("date")} /></div>
    <div className="field"><label>Etykieta (np. Komunikat, Wydarzenie)</label><input value={f.tag} onChange={set("tag")} /></div>
    <div className="field"><label>Tytuł</label><input value={f.title} onChange={set("title")} /></div>
    <div className="field"><label>Zajawka</label><input value={f.excerpt} onChange={set("excerpt")} /></div>
    <div className="field"><label>Tytuł (UA, opcjonalnie)</label><input value={f.titleUa} onChange={set("titleUa")} /></div>
    <div className="field"><label>Zajawka (UA, opcjonalnie)</label><input value={f.excerptUa} onChange={set("excerptUa")} /></div>
    <div style={{ display: "flex", gap: 10 }}>
      <button className="btn" onClick={save}>{editId ? "Zapisz zmiany" : "Dodaj aktualność"}</button>
      {editId && <button className="btn btn-ghost" onClick={() => { setEditId(null); setF(NEWS_EMPTY); }}>Anuluj</button>}
    </div>
    <hr className="rule" style={{ margin: "20px 0" }} />
    {news.map((n) => <div key={n.id} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--line)" }}>
      <span>{n.date} · <strong>{n.title}</strong> <span className="muted">({n.tag})</span></span>
      <span style={{ display: "flex", gap: 8, flex: "none" }}>
        <button className="btn-link" onClick={() => startEdit(n)}>Edytuj</button>
        <button className="btn-link" onClick={() => window.DData.deleteNews(n.id).then(reload)}>Usuń</button>
      </span>
    </div>)}
  </div>);
}
```

Uwaga: `startEdit` kopiuje pola dokumentu do formularza; `id: undefined` zapobiega zapisaniu pola `id` do Firestore (spread `{...n}` je wnosi). Przy `updateNews` przekazywany obiekt `f` nie może zawierać `id` — upewnij się, że po spreadzie usuwasz: `const { id, ...data } = f;` i zapisuj `data` (poprawiona wersja `save`):

```jsx
  const save = async () => {
    if (!f.title || !f.date) return;
    const { id, ...data } = f;
    if (editId) await window.DData.updateNews(editId, data);
    else await window.DData.createNews(data);
    setF(NEWS_EMPTY); setEditId(null); reload();
  };
```

- [ ] **Step 3: Test manualny na emulatorze**

Run: `npm run emulators` (osobny terminal) + `npm run serve`; zaloguj się kontem admin (skrypt nadawania roli: `scripts/`), dodaj/edytuj/usuń aktualność.
Jeśli emulator/konto admin niedostępne w sesji — zweryfikuj przez `npm run build` + code review i odnotuj brak testu manualnego w raporcie.

- [ ] **Step 4: Commit**

```bash
git add app/admin.jsx
git commit -m "feat: edytor aktualności w panelu admina (CRUD, pola UA)"
```

---

### Task 7: Aktualności z Firestore na stronach publicznych + edycja książek

**Files:**
- Modify: `app/pages2.jsx:259-305` (NewsPage → Firestore)
- Modify: `app/home.jsx:130-167` (sekcje biblioteczka/aktualności → Firestore)
- Modify: `app/admin.jsx` (BooksAdmin — edycja)
- Modify: `app/content.js` (usuń `news` i `library`)

**Interfaces:**
- Consumes: `DData.listNews`, `DData.listBooks`, `DData.updateBook`.
- Produces: `window.fmtNewsDate(iso, lang)` (helper w `app/pages2.jsx`): `"2026-07-31"` → `"31 lipca 2026"`.

- [ ] **Step 1: Helper daty + NewsPage na Firestore (`app/pages2.jsx`)**

```jsx
function fmtNewsDate(iso, lang) {
  const d = new Date(`${iso}T12:00:00`);
  if (isNaN(d)) return iso || "";
  return d.toLocaleDateString(lang === "ua" ? "uk-UA" : "pl-PL", { day: "numeric", month: "long", year: "numeric" });
}
```

`NewsPage`: stan `const [news, setNews] = React.useState(null);` + `React.useEffect(() => { window.DData.listNews().then(setNews); }, []);`. Render:
- `news === null` → `<p className="muted">Ładowanie…</p>`
- `news.length === 0` → `<p className="muted">Nie ma jeszcze żadnych aktualności.</p>`
- inaczej: dotychczasowy układ (wyróżniona pierwsza pozycja + lista), ale z `news[0]` / `news.map(...)` zamiast `C.news`, data przez `fmtNewsDate(n.date)`. Dodaj `fmtNewsDate` do `Object.assign(window, {...})` w tym pliku.

- [ ] **Step 2: Strona główna — aktualności i biblioteczka z Firestore (`app/home.jsx`)**

Na początku `HomePage`:

```jsx
  const [homeNews, setHomeNews] = React.useState([]);
  const [homeBooks, setHomeBooks] = React.useState([]);
  React.useEffect(() => {
    window.DData.listNews().then((n) => setHomeNews(n.slice(0, 2))).catch(() => {});
    window.DData.listBooks().then((b) => setHomeBooks(b.slice(0, 3))).catch(() => {});
  }, []);
```

W sekcji biblioteczki `C.library.slice(0, 3).map` → `homeBooks.map` (klucz `b.id`); w aktualnościach `C.news.slice(0, 2).map` → `homeNews.map` (klucz `n.id`, data `fmtNewsDate(n.date)`). Gdy listy puste — pokaż `<p className="muted">` odpowiednio „Biblioteczka jest właśnie uzupełniana." / „Wkrótce pojawią się pierwsze wpisy.".

- [ ] **Step 3: Usuń `news` i `library` z `app/content.js`**

Sprawdź przed usunięciem: `grep -rn "C\.news\|C\.library" app/` — nie może zostać żadne użycie.

- [ ] **Step 4: BooksAdmin — edycja (`app/admin.jsx`)**

Analogicznie do NewsAdmin: stan `editId`, formularz rozszerzony o kategorię i status:

```jsx
function BooksAdmin({ books, reload }) {
  const EMPTY = { title: "", author: "", category: "", status: "available" };
  const [f, setF] = React.useState(EMPTY);
  const [editId, setEditId] = React.useState(null);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const save = async () => {
    if (!f.title) return;
    const { id, ...data } = f;
    if (editId) await window.DData.updateBook(editId, data);
    else await window.DData.createBook(data);
    setF(EMPTY); setEditId(null); reload();
  };
  return (<div>
    <div className="field"><label>Tytuł</label><input value={f.title} onChange={set("title")} /></div>
    <div className="field"><label>Autor</label><input value={f.author} onChange={set("author")} /></div>
    <div className="field"><label>Kategoria</label><input value={f.category} onChange={set("category")} /></div>
    <div className="field"><label>Status</label>
      <select value={f.status} onChange={set("status")}>
        <option value="available">dostępna</option>
        <option value="borrowed">wypożyczona</option>
      </select></div>
    <div style={{ display: "flex", gap: 10 }}>
      <button className="btn" onClick={save}>{editId ? "Zapisz zmiany" : "Dodaj książkę"}</button>
      {editId && <button className="btn btn-ghost" onClick={() => { setEditId(null); setF(EMPTY); }}>Anuluj</button>}
    </div>
    <hr className="rule" style={{ margin: "20px 0" }} />
    {books.map((b) => <div key={b.id} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--line)" }}>
      <span>{b.title} <span className="muted">({b.status === "available" ? "dostępna" : "wypożyczona"})</span></span>
      <span style={{ display: "flex", gap: 8, flex: "none" }}>
        <button className="btn-link" onClick={() => { setEditId(b.id); setF({ ...EMPTY, ...b, id: undefined }); }}>Edytuj</button>
        <button className="btn-link" onClick={() => window.DData.deleteBook(b.id).then(reload)}>Usuń</button>
      </span>
    </div>)}
  </div>);
}
```

- [ ] **Step 5: Build + smoke**

Run: `npm run build`
Expected: OK. Strona główna i Aktualności działają bez `C.news`/`C.library` (stany puste pokazują komunikaty); edycja książki na emulatorze zmienia status widoczny w Biblioteczce.

- [ ] **Step 6: Commit**

```bash
git add app/pages2.jsx app/home.jsx app/admin.jsx app/content.js
git commit -m "feat: aktualności i biblioteczka z Firestore na stronach publicznych; edycja książek w adminie"
```

---

### Task 8: Fundament i18n — dwujęzyczna struktura treści

**Files:**
- Modify: `app/content.js` (→ `CONTENT_ALL {pl, ua}` + `setContentLang` + sekcja `ui`)
- Modify: `app/main.jsx` (wywołanie `setContentLang(lang)`)
- Modify: `app/components.jsx` (usunięcie modułowego `const C`, stringi z `C.ui`)
- Modify: `app/home.jsx`, `app/pages2.jsx`, `app/pages3.jsx` (stringi z `C.ui`)

**Interfaces:**
- Produces: `window.CONTENT_ALL = { pl, ua }`; `window.setContentLang(lang)` — ustawia `window.CONTENT` na PL lub deep-merge(PL, UA); `C.ui.*` — patrz struktura niżej. Task 9 wypełnia `ua`.

- [ ] **Step 1: Przebudowa `app/content.js`**

Całą dotychczasową zawartość `window.CONTENT = {...}` przenieś do stałej `PL`, dodaj na końcu pliku:

```js
/* — struktura UA identyczna jak PL; puste = fallback do PL (Task 9 wypełnia) — */
const UA = {};

function deepMergeContent(base, over) {
  if (Array.isArray(base) || Array.isArray(over)) return over !== undefined ? over : base;
  if (typeof base === "object" && base !== null && typeof over === "object" && over !== null) {
    const out = {};
    for (const k of new Set([...Object.keys(base), ...Object.keys(over)])) {
      out[k] = deepMergeContent(base[k], over[k]);
    }
    return out;
  }
  return over !== undefined ? over : base;
}

window.CONTENT_ALL = { pl: PL, ua: UA };
window.setContentLang = (lang) => {
  window.CONTENT = lang === "ua" ? deepMergeContent(PL, UA) : PL;
};
window.setContentLang("pl");
```

- [ ] **Step 2: Sekcja `ui` w `PL` — wszystkie stringi zaszyte w komponentach**

Dodaj do `PL` (i przenieś użycia z komponentów; lista wg plików w Step 4). Struktura:

```js
  ui: {
    nav: { about: "O nas", zones: "Strefy wsparcia", schedule: "Harmonogram", library: "Biblioteczka", news: "Aktualności", contact: "Kontakt", support: "Wesprzyj nas", home: "Strona główna", signups: "Zapisz się na warsztaty", login: "Zaloguj się", account: "Konto", panel: "Panel", skip: "Przejdź do treści" },
    footer: { blurb: "Wspólnota trzeźwości, wsparcia i wzajemnego szacunku.", zonesTitle: "Strefy wsparcia", clubTitle: "Klub", signups: "Zapisy na warsztaty", privacy: "Polityka prywatności", fundedBy: (project, fund) => `Projekt „${project}” dofinansowany ze środków ${fund}.` },
    cookie: { text: "Używamy wyłącznie niezbędnych plików cookies, aby strona działała poprawnie. Nie śledzimy Cię i nie zbieramy danych wrażliwych.", privacy: "Polityka prywatności", onlyNecessary: "Tylko niezbędne", ok: "Rozumiem" },
    common: { readMore: "Wejdź do strefy", allNews: "Wszystkie aktualności", browseLibrary: "Przeglądaj biblioteczkę", ourStory: "Poznaj naszą historię", contactUs: "Skontaktuj się z nami", meetingDetails: "Szczegóły spotkań", loading: "Ładowanie…", available: "Dostępna", borrowed: "Wypożyczona" },
    home: { zonesEyebrow: "Trzy strefy wsparcia", zonesTitle: "Każdy znajdzie tu swoje miejsce.", zonesLead: "Niezależnie od tego, czy walczysz z własnym nałogiem, żyjesz obok osoby uzależnionej, czy nosisz w sobie doświadczenia z dzieciństwa — jest grupa, która Cię zrozumie.", schedEyebrow: "Spotkania", schedTitle: "Najbliższe spotkanie.", libTitle: "Wirtualna biblioteczka", libLead: "Literatura psychologiczna i terapeutyczna zakupiona w ramach projektu. Sprawdź, co jest dostępne i zarezerwuj książkę na spotkaniu.", libEmpty: "Biblioteczka jest właśnie uzupełniana.", newsTitle: "Aktualności", newsLead: "Relacje z warsztatów, wydarzenia i bieżące komunikaty zarządu.", newsEmpty: "Wkrótce pojawią się pierwsze wpisy." },
    cta: { eyebrow: "Zrób pierwszy krok", title: "Nie musisz być gotowy. Musisz tylko przyjść.", body: "Zapisz się na warsztaty albo po prostu przyjdź na najbliższe spotkanie otwarte. Twoje dane nie są nigdzie zapisywane — trafiają wyłącznie na skrzynkę Stowarzyszenia.", signups: "Zapisz się na warsztaty", member: "Zostań członkiem stowarzyszenia", fee: "Zapłać składkę", donate: "Przekaż darowiznę" },
    about: { missionTitle: "Nasza misja", mission1: "Stowarzyszenie Pomocy i Integracji Społecznej „Desiderata” prowadzi w Ozimku Klub Abstynenta — miejsce otwarte dla każdego, kto chce żyć w trzeźwości i wspierać w niej innych. Działamy lokalnie, blisko ludzi, bez wielkich słów.", mission2: "Wierzymy, że zdrowienie dzieje się we wspólnocie. Dlatego tworzymy przestrzeń wolną od oceniania, w której doświadczenie jednej osoby staje się nadzieją dla drugiej.", projectTitle: "Projekt Desiderata 2.0", chaos: "Chaos", work: "Praca", calm: "Spokój", path: "Zdrowienie to droga od splątania do spokoju. Nie idziemy nią sami." },
    contact: { title: "Odezwij się do nas.", addressTitle: "Adres", emailTitle: "E-mail", meetingsTitle: "Spotkania", meetingsLines: ["Piątki o 17:00 — wstęp wolny", "Klub Zdrowia w Ozimku, ul. Wyzwolenia 41"], phonesTitle: "Telefony wsparcia", privacyTitle: "Dane i prywatność", privacyLines: ["Nie zbieramy danych wrażliwych.", "Wiadomości trafiają wyłącznie na naszą skrzynkę."], rep: "Reprezentant" },
    schedulePage: { eyebrow: "Spotkania", crumb: "Harmonogram", title: "Spotykamy się w każdy piątek." },
    libraryPage: { /* skopiuj DOSŁOWNIE stringi z LibraryPage w app/pages2.jsx:222-258 (nagłówek PageHero, lead, etykiety filtrów/przycisków rezerwacji, komunikaty) — otwórz plik i przenieś każdy polski string do klucza o opisowej nazwie */ },
    newsPage: { eyebrow: "Aktualności", crumb: "Aktualności", empty: "Nie ma jeszcze żadnych aktualności.", /* + pozostałe stringi NewsPage z app/pages2.jsx:259-305 skopiowane dosłownie */ },
    eventsPage: { /* skopiuj DOSŁOWNIE stringi EventsPage z app/pages3.jsx:7-37: tytuł i lead PageHero, "Zapisz się", "Zaloguj się, by się zapisać", "Jesteś zapisany", komunikat o weryfikacji e-maila */ },
    privacy: { title: "Twoje dane są bezpieczne.", eyebrow: "Polityka prywatności", sections: [ /* przenieś 1:1 tablicę `sections` z PrivacyPage (app/pages3.jsx:88-96) — te same obiekty {h, p}; stringi z interpolacją C.org zamień na funkcje (org) => `...` wywoływane w komponencie */ ], note: "Niniejsza Polityka Prywatności dotyczy działającego serwisu z kontami użytkowników. Obowiązuje od momentu uruchomienia systemu rejestracji i logowania." },
  },
```

Uwaga na `footer.fundedBy` — funkcja w treści jest OK (deep-merge kopiuje przez `over !== undefined`), ale funkcja nie przejdzie przez JSON — nie serializujemy contentu, więc bez ryzyka.

- [ ] **Step 3: `app/main.jsx` — język steruje treścią**

W `App`, bezpośrednio po deklaracjach stanu (przed jakimkolwiek renderem):

```jsx
  window.setContentLang(lang);
```

oraz w `INDEX_HTML`/`Desiderata.html` nic nie zmieniamy (content.js ładuje się pierwszy — `setContentLang("pl")` inicjalizuje). `setLangP` bez zmian — zmiana stanu `lang` powoduje re-render całego drzewa, a `window.setContentLang(lang)` w ciele `App` przestawia treść przed renderem dzieci.

- [ ] **Step 4: Usuń modułowe `const C = window.CONTENT` i podepnij `C.ui`**

- `app/components.jsx:7` — usuń `const C = window.CONTENT;` z top-level. W `Header`, `Footer`, `LogoBar`, `CookieBar` dodaj na początku funkcji `const C = window.CONTENT;`. `NAV` (tablica modułowa) → zamień na funkcję `const navItems = (C) => [...]` z etykietami z `C.ui.nav`, wywoływaną w `Header`.
- Wszystkie polskie stringi w JSX plików `components.jsx`, `home.jsx`, `pages2.jsx`, `pages3.jsx` (nagłówki sekcji, przyciski, komunikaty, etykiety ContactRow, sekcje PrivacyPage, teksty EventsPage) zamień na odwołania do `C.ui.*` wg struktury ze Step 2. Mechanicznie: `grep -n '"[A-ZĄĆĘŁŃÓŚŹŻ]' app/*.jsx` pomaga znaleźć pominięte.
- POZA zakresem: `app/auth-ui.jsx`, `app/admin.jsx`, `app/tweaks-panel.jsx` (pozostają PL), atrybuty `aria-label`/`title` w narzędziach headera (mogą zostać PL — dostępność PL jest akceptowalna w tym wydaniu).

- [ ] **Step 5: Build + smoke PL**

Run: `npm run build`
Expected: OK; strona wygląda identycznie jak przed taskiem (PL bez zmian wizualnych). Przełącznik UA na razie nic nie zmienia (UA puste → fallback PL) poza banerem, który zostaje do Task 9.

- [ ] **Step 6: Commit**

```bash
git add app/content.js app/main.jsx app/components.jsx app/home.jsx app/pages2.jsx app/pages3.jsx
git commit -m "feat: fundament i18n — CONTENT_ALL pl/ua, stringi komponentów w content.js"
```

---

### Task 9: Tłumaczenie ukraińskie

**Files:**
- Modify: `app/content.js` (wypełnienie `UA`)
- Modify: `app/components.jsx` (Header — baner UA, lang w `<html>`)
- Modify: `app/pages2.jsx` (NewsPage/home — pola `titleUa`/`excerptUa`, data wg języka)

**Interfaces:**
- Consumes: strukturę `PL`/`C.ui` z Task 8, `fmtNewsDate(iso, lang)` z Task 7.

- [ ] **Step 1: Wypełnij `UA` w `app/content.js`**

Przetłumacz na ukraiński KAŻDĄ sekcję drzewa `PL` (org.name/full/club/addr zostają po polsku jako nazwy własne — przetłumacz tylko `org.project` opisowo i `org.reg` NIE tłumacz; hero, intro, stats, statsNote, meeting, help, zones — komplet, schedule, support, ui — komplet). Wykonawca (Claude) tłumaczy samodzielnie; rejestr: ciepły, prosty, bez kalk z rosyjskiego; „Klub Abstynenta" → „Клуб тверезості (Klub Abstynenta)" przy pierwszym użyciu, dalej „клуб". Telefony/adresy/godziny bez zmian. W `ui.contact.phonesTitle` po ukraińsku zaznacz, że Ania rozmawia po ukraińsku.

W commit message dodaj linię: `Tłumaczenie do weryfikacji przez Anię (native speaker).`

- [ ] **Step 2: Header — usuń baner „Переклад готується", ustaw `lang` dokumentu**

Usuń blok `{lang === "ua" && (<div…Переклад українською готується…</div>)}` z `app/components.jsx`. W `app/main.jsx`, w efekcie ustawiającym atrybuty roota, dodaj:

```jsx
    el.setAttribute("lang", lang === "ua" ? "uk" : "pl");
```

- [ ] **Step 3: Aktualności — pola UA**

W `NewsPage` i sekcji aktualności na stronie głównej: gdy `lang === "ua"`, używaj `n.titleUa || n.title` i `n.excerptUa || n.excerpt`; datę formatuj `fmtNewsDate(n.date, lang)`. `lang` odczytuj z `document.documentElement.getAttribute("lang") === "uk" ? "ua" : "pl"` LUB prościej: przekaż `lang` przez propsy z `App` do `NewsPage`/`HomePage` (preferowane — jawny przepływ; `App` już ma `lang` w stanie). Wybierz wariant z propsami.

- [ ] **Step 4: Build + smoke UA**

Run: `npm run build`
Expected: OK. Przełącznik UA zmienia całą stronę publiczną na ukraiński; brak mieszanki językowej na stronie głównej, strefach, harmonogramie, kontakcie, wsparciu, prywatności; panel admina/konto — PL.

- [ ] **Step 5: Commit**

```bash
git add app/content.js app/components.jsx app/main.jsx app/pages2.jsx app/home.jsx
git commit -m "feat: pełna wersja ukraińska strony publicznej

Tłumaczenie do weryfikacji przez Anię (native speaker)."
```

---

### Task 10: Weryfikacja końcowa

**Files:** brak nowych — przegląd całości.

- [ ] **Step 1: Pełny build i testy**

Run: `npm run build && npm run test:rules`
Expected: build OK, wszystkie testy reguł PASS.

- [ ] **Step 2: Smoke-test macierzy stron**

`npm run serve` + przejdź: `/#/`, `#/o-nas`, `#/harmonogram`, `#/biblioteczka`, `#/aktualnosci`, `#/wsparcie`, `#/kontakt`, `#/prywatnosc` — każdą w PL i UA, w motywie jasnym i ciemnym (minimum: home + wsparcie + kontakt w 4 kombinacjach, resztę w PL/jasnym). Sprawdź belkę w stopce w obu motywach.

- [ ] **Step 3: Sprzątanie**

`grep -rn "C\.news\|C\.library\|intro\.points" app/` → zero trafień. `git status` czysty.

- [ ] **Step 4: Raport dla Zamawiającej**

W podsumowaniu wypisz: (a) placeholder numeru konta do uzupełnienia, (b) tłumaczenie UA do weryfikacji przez Anię, (c) reguły Firestore wymagają deployu jeśli Task 5 Step 7 został pominięty, (d) aktualności trzeba dodać przez panel admina (stare wpisy demo zniknęły).
