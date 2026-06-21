/* ============================================================
   Desiderata — treść (PL). UA jako placeholder.
   Wszystkie teksty osadzone tutaj, by łatwo je edytować.
   ============================================================ */
window.CONTENT = {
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
    lead: "Klub Abstynenta w Ozimku to wspólnota ludzi, którzy wybrali trzeźwość — i którzy są tu po to, by wspierać kolejnych. Bez oceniania, bez pośpiechu, z otwartymi drzwiami.",
    ctaPrimary: "Znajdź wsparcie dla siebie",
    ctaSecondary: "Zobacz harmonogram mityngów",
  },

  intro: {
    eyebrow: "O nas",
    title: "Trzeźwa wspólnota, która wyciąga rękę.",
    body: "Od lat tworzymy w Ozimku bezpieczną przestrzeń dla osób uzależnionych, ich rodzin i bliskich. Spotykamy się, rozmawiamy, uczymy się żyć na nowo — krok po kroku. Nie musisz robić tego sam. Wystarczy, że przyjdziesz.",
    points: [
      "Spotkania grup wsparcia przez cały tydzień",
      "Pomoc dla osób uzależnionych, współuzależnionych i DDA",
      "Warsztaty, biblioteczka terapeutyczna i wydarzenia społeczne",
    ],
  },

  stats: [
    { num: "30+", lbl: "lat działalności na rzecz trzeźwości w gminie Ozimek" },
    { num: "3", lbl: "strefy wsparcia: nowicjusz, rodzina, DDA" },
    { num: "12", lbl: "spotkań grup w typowym tygodniu" },
  ],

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

  schedule: [
    { day: "Poniedziałek", dayN: 1, time: "17:00", group: "Grupa AA „Spokój”", zone: "Mityng otwarty", room: "Sala duża" },
    { day: "Poniedziałek", dayN: 1, time: "18:30", group: "Strefa Nowicjusza", zone: "Spotkanie wprowadzające", room: "Sala mała" },
    { day: "Wtorek", dayN: 2, time: "17:30", group: "Al-Anon", zone: "Grupa rodzinna", room: "Sala mała" },
    { day: "Środa", dayN: 3, time: "18:00", group: "Grupa AA „Desiderata”", zone: "Mityng zamknięty", room: "Sala duża" },
    { day: "Czwartek", dayN: 4, time: "17:00", group: "Warsztat DDA", zone: "Grupa terapeutyczna", room: "Sala mała" },
    { day: "Czwartek", dayN: 4, time: "19:00", group: "Klub — wieczór przy herbacie", zone: "Spotkanie otwarte", room: "Świetlica" },
    { day: "Piątek", dayN: 5, time: "18:00", group: "Grupa AA „Krok po kroku”", zone: "Mityng otwarty", room: "Sala duża" },
    { day: "Sobota", dayN: 6, time: "16:00", group: "Strefa Nowicjusza", zone: "Spotkanie otwarte", room: "Sala mała" },
    { day: "Niedziela", dayN: 7, time: "17:00", group: "Mityng spikerski", zone: "Mityng otwarty", room: "Sala duża" },
  ],

  library: [
    { title: "Anonimowi Alkoholicy", author: "Wspólnota AA", cat: "Podstawy", status: "available" },
    { title: "Wytrwać w trzeźwości", author: "Terry Gorski", cat: "Nawroty", status: "borrowed" },
    { title: "Toksyczni rodzice", author: "Susan Forward", cat: "DDA", status: "available" },
    { title: "Zrozumieć współuzależnienie", author: "Pia Mellody", cat: "Al-Anon", status: "available" },
    { title: "Dorosłe Dzieci Alkoholików", author: "Janet G. Woititz", cat: "DDA", status: "borrowed" },
    { title: "Codzienne refleksje", author: "Wspólnota AA", cat: "Codzienność", status: "available" },
    { title: "Drugie życie. O wychodzeniu z nałogu", author: "praca zbiorowa", cat: "Świadectwa", status: "available" },
    { title: "Granice. Kiedy mówić TAK, jak mówić NIE", author: "Cloud, Townsend", cat: "Al-Anon", status: "borrowed" },
  ],

  news: [
    { date: "8 czerwca 2026", tag: "Warsztaty", title: "Warsztat 3: Praca z emocjami — relacja ze spotkania", excerpt: "Sobotni warsztat zgromadził rekordową liczbę uczestników. Dziękujemy wszystkim za otwartość i wspólny czas." },
    { date: "24 maja 2026", tag: "Wydarzenie", title: "Majówka trzeźwości nad Jeziorem Turawskim", excerpt: "Wspólne wyjście, ognisko i rozmowy do późna. Tak wygląda zabawa bez procentów — i było naprawdę dobrze." },
    { date: "12 maja 2026", tag: "Komunikat", title: "Nowe pozycje w biblioteczce terapeutycznej", excerpt: "Dzięki projektowi Desiderata 2.0 nasza biblioteczka wzbogaciła się o kilkanaście nowych tytułów. Zapraszamy do wypożyczania." },
  ],

  workshops: [
    { n: 1, title: "Warsztat 1 — Fundamenty trzeźwości", desc: "Czym jest uzależnienie i od czego zacząć. Spotkanie wprowadzające dla nowych osób." },
    { n: 2, title: "Warsztat 2 — Rodzina i współuzależnienie", desc: "Dla bliskich osób uzależnionych. Granice, komunikacja i troska o siebie." },
    { n: 3, title: "Warsztat 3 — Praca z emocjami", desc: "Rozpoznawanie i nazywanie uczuć. Narzędzia radzenia sobie ze stresem i napięciem." },
    { n: 4, title: "Warsztat 4 — Schematy DDA", desc: "Dla Dorosłych Dzieci Alkoholików. Praca nad wzorcami wyniesionymi z domu." },
  ],
};
