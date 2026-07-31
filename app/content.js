/* ============================================================
   Desiderata — treść PL + UA.
   Wszystkie teksty osadzone tutaj, by łatwo je edytować.
   window.CONTENT wybierane przez setContentLang(lang);
   brakujące pola UA spadają do PL (deep-merge).
   ============================================================ */
const PL = {
  org: {
    name: "Desiderata",
    full: "Stowarzyszenie Pomocy i Integracji Społecznej „Desiderata”",
    club: "Klub Abstynenta w Ozimku",
    addr: "ul. Plac Wolności 6c/2, 46-040 Ozimek",
    email: "pwmatra@onet.eu",
    domain: "desiderata.org.pl",
    rep: "Zbigniew Matracki",
    reg: "Rejestr stowarzyszeń przy Staroście Opolskim, nr 38 · NIP 9910563609",
    project: "Desiderata 2.0 – cyfrowe fundamenty dla trzeźwej wspólnoty",
    fund: "Rządowy Program NOWEFIO na lata 2021–2030",
  },

  hero: {
    poem: "Krocz spokojnie wśród zgiełku i pośpiechu — pamiętaj, jaki spokój można znaleźć w ciszy.",
    poemCite: "Desiderata · Max Ehrmann, 1927",
    title: "Jest miejsce, gdzie można odetchnąć.",
    titleParts: { pre: "Jest miejsce,", italic: "gdzie można", post: "odetchnąć." },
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

  help: {
    title: "Potrzebujesz pomocy?",
    lead: "Zadzwoń — po drugiej stronie jest ktoś, kto rozumie.",
    phones: [
      { name: "Zbyszek", tel: "792473599", label: "792 473 599" },
      { name: "Piotrek", tel: "510218363", label: "510 218 363" },
      { name: "Ania", tel: "577277157", label: "577 277 157", note: "po ukraińsku" },
    ],
  },

  zones: [
    {
      id: "nowicjusz",
      icon: "sprout",
      ink: "figRun",
      name: "Strefa Nowicjusza",
      tag: "Pierwsze kroki w abstynencji",
      lead: "Dla osób, które właśnie podejmują decyzję o trzeźwości — albo dopiero się nad nią zastanawiają.",
      intro: "Początek bywa najtrudniejszy. W Strefie Nowicjusza nikt nie oczekuje od Ciebie gotowych odpowiedzi. Pokażemy Ci, jak wygląda spotkanie, kto tu jest i jak działają pierwsze tygodnie trzeźwości. Możesz tylko posłuchać — to też jest pierwszy krok.",
      offer: [
        "Spotkania otwarte, na które można przyjść bez zapowiedzi",
        "Indywidualna rozmowa z osobą, która sama przeszła tę drogę",
        "Materiały i literatura na start, dostępne w biblioteczce",
        "Informacja o terapii i placówkach w okolicy",
      ],
      quote: "Nie musisz być gotowy. Musisz tylko przyjść.",
    },
    {
      id: "al-anon",
      icon: "hands",
      ink: "walkTogether",
      name: "Strefa Al-Anon",
      tag: "Dla rodzin i bliskich",
      lead: "Wsparcie dla współuzależnionych — partnerów, rodziców, dzieci i przyjaciół osób pijących.",
      intro: "Uzależnienie dotyka całą rodzinę. Jeśli żyjesz obok osoby uzależnionej, masz prawo zadbać o siebie. W Strefie Al-Anon spotkasz ludzi, którzy rozumieją bez słów — bo byli dokładnie tam, gdzie Ty jesteś teraz.",
      offer: [
        "Grupy wsparcia dla współuzależnionych",
        "Rozmowy o granicach, poczuciu winy i odzyskiwaniu spokoju",
        "Wiedza o mechanizmach współuzależnienia",
        "Przestrzeń, w której można mówić szczerze i bez wstydu",
      ],
      quote: "Twoje zdrowie i spokój też się liczą.",
    },
    {
      id: "dda",
      icon: "person",
      ink: "figArms",
      name: "Strefa DDA",
      tag: "Dorosłe Dzieci Alkoholików",
      lead: "Dla dorosłych, którzy wychowali się w domu z problemem alkoholowym.",
      intro: "Dom, w którym piło się alkohol, zostawia ślad — nawet wiele lat później. W Strefie DDA pracujemy nad tym, co wynieśliśmy z dzieciństwa: nadmierną kontrolą, lękiem, trudnością w zaufaniu. Tu można to wreszcie nazwać i odłożyć.",
      offer: [
        "Grupy i warsztaty dla Dorosłych Dzieci Alkoholików",
        "Praca nad schematami wyniesionymi z domu rodzinnego",
        "Bezpieczna, poufna atmosfera bez oceniania",
        "Polecana literatura i ćwiczenia do pracy własnej",
      ],
      quote: "To nie była Twoja wina. A teraz — Twój wybór.",
    },
  ],

  /* — teksty interfejsu (nawigacja, stopka, strony) — */
  ui: {
    nav: {
      about: "O nas", zones: "Strefy wsparcia", schedule: "Harmonogram", library: "Biblioteczka",
      news: "Aktualności", contact: "Kontakt", support: "Wesprzyj nas", home: "Strona główna",
      signups: "Zapisz się na warsztaty", login: "Zaloguj się", account: "Konto", panel: "Panel",
      skip: "Przejdź do treści", start: "Start",
    },
    footer: {
      blurb: "Wspólnota trzeźwości, wsparcia i wzajemnego szacunku.",
      zonesTitle: "Strefy wsparcia", clubTitle: "Klub", signups: "Zapisy na warsztaty",
      privacy: "Polityka prywatności",
      fundedBy: (project, fund) => `Projekt „${project}” dofinansowany ze środków ${fund}.`,
    },
    cookie: {
      text: "Używamy wyłącznie niezbędnych plików cookies, aby strona działała poprawnie. Nie śledzimy Cię i nie zbieramy danych wrażliwych.",
      privacy: "Polityka prywatności", onlyNecessary: "Tylko niezbędne", ok: "Rozumiem",
    },
    common: {
      readMore: "Wejdź do strefy", allNews: "Wszystkie aktualności", browseLibrary: "Przeglądaj biblioteczkę",
      ourStory: "Poznaj naszą historię", contactUs: "Skontaktuj się z nami", meetingDetails: "Szczegóły spotkań",
      loading: "Ładowanie…", available: "Dostępna", borrowed: "Wypożyczona",
    },
    ph: {
      community: "Zdjęcie wspólnoty / wnętrza klubu", groupMeeting: "Spotkanie grupy wsparcia",
      workshopPhoto: "Zdjęcie z warsztatu", photo: "Zdjęcie", map: "Mapa / zdjęcie wejścia do klubu",
    },
    home: {
      zonesEyebrow: "Trzy strefy wsparcia", zonesTitle: "Każdy znajdzie tu swoje miejsce.",
      zonesLead: "Niezależnie od tego, czy walczysz z własnym nałogiem, żyjesz obok osoby uzależnionej, czy nosisz w sobie doświadczenia z dzieciństwa — jest grupa, która Cię zrozumie.",
      schedEyebrow: "Spotkania", schedTitle: "Najbliższe spotkanie.",
      libTitle: "Wirtualna biblioteczka",
      libLead: "Literatura psychologiczna i terapeutyczna zakupiona w ramach projektu. Sprawdź, co jest dostępne i zarezerwuj książkę na spotkaniu.",
      libEmpty: "Biblioteczka jest właśnie uzupełniana.",
      newsTitle: "Aktualności",
      newsLead: "Relacje z warsztatów, wydarzenia i bieżące komunikaty zarządu.",
      newsEmpty: "Wkrótce pojawią się pierwsze wpisy.",
    },
    cta: {
      eyebrow: "Zrób pierwszy krok", title: "Nie musisz być gotowy. Musisz tylko przyjść.",
      body: "Zapisz się na warsztaty albo po prostu przyjdź na najbliższe spotkanie otwarte. Twoje dane nie są nigdzie zapisywane — trafiają wyłącznie na skrzynkę Stowarzyszenia.",
      signups: "Zapisz się na warsztaty", member: "Zostań członkiem stowarzyszenia",
      fee: "Zapłać składkę", donate: "Przekaż darowiznę",
    },
    zone: {
      expect: "Czego możesz się spodziewać", meetings: "Spotkania tej strefy",
      checkSchedule: "Sprawdź pełny harmonogram.", fullSchedule: "Pełny harmonogram",
      signups: "Zapisz się na warsztaty", signupsSub: "Bezpiecznie i bez zbędnych formalności.",
    },
    about: {
      eyebrow: "O nas", crumb: "O nas",
      chaos: "Chaos", work: "Praca", calm: "Spokój",
      path: "Zdrowienie to droga od splątania do spokoju. Nie idziemy nią sami.",
      missionTitle: "Nasza misja",
      mission1: "Stowarzyszenie Pomocy i Integracji Społecznej „Desiderata” prowadzi w Ozimku Klub Abstynenta — miejsce otwarte dla każdego, kto chce żyć w trzeźwości i wspierać w niej innych. Działamy lokalnie, blisko ludzi, bez wielkich słów.",
      mission2: "Wierzymy, że zdrowienie dzieje się we wspólnocie. Dlatego tworzymy przestrzeń wolną od oceniania, w której doświadczenie jednej osoby staje się nadzieją dla drugiej.",
      projectTitle: "Projekt Desiderata 2.0",
      project1: (project) => `„${project}” to inicjatywa, dzięki której budujemy cyfrowe fundamenty naszej wspólnoty: nową stronę, biblioteczkę i narzędzia rekrutacji na warsztaty.`,
      project2: (fund) => `Projekt jest dofinansowany ze środków ${fund}.`,
    },
    schedulePage: { eyebrow: "Spotkania", crumb: "Harmonogram", title: "Spotykamy się w każdy piątek." },
    libraryPage: {
      eyebrow: "Wirtualna biblioteczka", crumb: "Biblioteczka",
      title: "Literatura, która pomaga zrozumieć.",
      lead: "Sprawdź dostępność i zarezerwuj książkę online. Odbiór i zwrot potwierdza klub.",
      search: "Szukaj…", reserve: "Zarezerwuj", loginToReserve: "Zaloguj się, by zarezerwować",
      reservedByYou: "Zarezerwowana przez Ciebie", unavailable: "Niedostępna",
      verifyFirst: "Najpierw zweryfikuj e-mail.",
    },
    newsPage: {
      eyebrow: "Aktualności", crumb: "Aktualności",
      title: "Co dzieje się w klubie.",
      lead: "Relacje z warsztatów, wydarzenia, komunikaty zarządu i zdjęcia z naszych spotkań.",
      empty: "Nie ma jeszcze żadnych aktualności.",
    },
    eventsPage: {
      eyebrow: "Wydarzenia i warsztaty", crumb: "Zapisy",
      title: "Zapisz się na warsztaty.",
      lead: "Wybierz wydarzenie i zapisz się jednym kliknięciem. Zapis trafia bezpiecznie do systemu klubu.",
      signUp: "Zapisz się", loginToSign: "Zaloguj się, by się zapisać", signedUp: "Jesteś zapisany",
      verifyFirst: "Najpierw zweryfikuj e-mail (link wysłaliśmy przy rejestracji).",
    },
    supportPage: { crumb: "Wsparcie", accountTitle: "Konto do wpłat", mailSubject: "Członkostwo w Stowarzyszeniu Desiderata" },
    contact: {
      eyebrow: "Kontakt", crumb: "Kontakt", title: "Odezwij się do nas.",
      addressTitle: "Adres", emailTitle: "E-mail", phonesTitle: "Telefony wsparcia",
      meetingsTitle: "Spotkania",
      meetingsLines: ["Piątki o 17:00 — wstęp wolny", "Klub Zdrowia w Ozimku, ul. Wyzwolenia 41"],
      privacyTitle: "Dane i prywatność",
      privacyLines: ["Nie zbieramy danych wrażliwych.", "Wiadomości trafiają wyłącznie na naszą skrzynkę."],
      rep: "Reprezentant",
    },
    privacy: {
      eyebrow: "Polityka prywatności", crumb: "Polityka prywatności", title: "Twoje dane są bezpieczne.",
      sections: [
        { h: "Administrator danych", p: (org) => `Administratorem jest ${org.full}, ${org.addr}, kontakt: ${org.email}.` },
        { h: "Jakie dane przetwarzamy", p: () => "Przy zakładaniu konta przetwarzamy imię/pseudonim oraz adres e-mail. Zapisy na wydarzenia i rezerwacje książek są powiązane z Twoim kontem." },
        { h: "Podstawa prawna i cel", p: () => "Dane przetwarzamy na podstawie Twojej zgody (art. 6 ust. 1 lit. a RODO) w celu obsługi konta, zapisów na wydarzenia i rezerwacji biblioteki." },
        { h: "Podmiot przetwarzający", p: () => "Dane przechowujemy w usłudze Google Firebase (Google Cloud) jako podmiocie przetwarzającym, w infrastrukturze UE." },
        { h: "Twoje prawa", p: () => 'Masz prawo dostępu, sprostowania i usunięcia danych. Konto możesz usunąć samodzielnie w zakładce „Konto” lub pisząc do nas.' },
        { h: "Okres przechowywania", p: () => "Dane przechowujemy do czasu usunięcia konta lub cofnięcia zgody." },
        { h: "Bezpieczeństwo", p: () => "Połączenie szyfrowane (HTTPS). Dostęp do danych chronią reguły bezpieczeństwa; dane widzi tylko ich właściciel oraz upoważniony zarząd klubu." },
      ],
      note: "Niniejsza Polityka Prywatności dotyczy działającego serwisu z kontami użytkowników. Obowiązuje od momentu uruchomienia systemu rejestracji i logowania.",
    },
  },

  schedule: [
    { day: "Piątek", dayN: 5, time: "17:00", group: "Spotkanie Klubu Abstynenta", zone: "Spotkanie otwarte", room: "Klub Zdrowia, ul. Wyzwolenia 41" },
  ],

};

/* ============================================================
   UA — tłumaczenie ukraińskie (uzupełniane; brak pola = PL)
   ============================================================ */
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
