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
    account: "23 1140 2004 0000 3102 8620 5578 (mBank)",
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
      photo: "img/photos/pierwszy-krok.webp",
      photoAlt: "Dłoń i jej cień na jasnej ścianie — wyciągnięta ku drugiej osobie",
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
      photo: "img/photos/uscisk.webp",
      photoAlt: "Bliscy obejmujący się nawzajem ramionami",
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
      photo: "img/photos/dotyk.webp",
      photoAlt: "Dwie dłonie delikatnie stykające się w półmroku",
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
      heroHands: "Dłonie wielu osób splecione w krąg w promieniach słońca",
      together: "Grupa przyjaciół obejmująca się ramionami wśród pól",
      meetingHands: "Dłonie grupy złożone razem na tle nieba",
      reach: "Dwie dłonie wyciągnięte ku sobie w ciepłym świetle",
      walk: "Grupa podczas wspólnego spaceru wśród drzew",
      photo: "Zdjęcie",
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
   UA — tłumaczenie ukraińskie (brak pola = PL).
   Tłumaczenie robocze — do weryfikacji przez Anię.
   Nazwy własne (Desiderata, Klub Zdrowia, adresy) zostają po polsku.
   ============================================================ */
const UA = {
  org: {
    project: "Desiderata 2.0 — цифрові основи для тверезої спільноти",
  },

  hero: {
    poem: "Іди спокійно серед галасу й поспіху — пам'ятай, який спокій можна знайти в тиші.",
    poemCite: "Desiderata · Макс Ерманн, 1927",
    title: "Є місце, де можна перевести подих.",
    titleParts: { pre: "Є місце,", italic: "де можна", post: "перевести подих." },
    lead: "Ми зустрічаємося щоп'ятниці о 17:00 — Klub Zdrowia в Озімку, вул. Wyzwolenia 41, 46-040 Ozimek. Вхід вільний. Запрошуємо людей із залежністю, співзалежних, дорослих дітей алкоголіків (ДДА) та всіх, кому близька ідея тверезого життя.",
    ctaPrimary: "Знайди підтримку для себе",
    ctaSecondary: "Подробиці зустрічей",
  },

  intro: {
    eyebrow: "Шукаємо приміщення",
    title: "Шукаємо приміщення для Клубу тверезості!",
    body: "Наша мета — Клуб тверезості (Klub Abstynenta), відкритий щодня: місце, де кожного дня можна знайти підтримку, розмову та безпечний, тверезий простір. Наразі ми шукаємо відповідне приміщення в Озімку. До того часу зустрічаємося щоп'ятниці о 17:00 у Klub Zdrowia в Озімку, вул. Wyzwolenia 41.",
    appeal: "Якщо знаєш приміщення, яке могло б служити нашій спільноті, або хочеш допомогти його знайти — зв'яжися з нами.",
  },

  stats: [
    { num: "30+", lbl: "років досвіду декого з нас із проблемою залежності" },
    { num: "3", lbl: "зони підтримки: новачок, родина, ДДА" },
    { num: "15+", lbl: "активних членів товариства" },
  ],
  statsNote: "Найближчі зустрічі: вул. Wyzwolenia 41, п'ятниця о 17:00",

  meeting: {
    day: "П'ятниця",
    time: "17:00",
    place: "Klub Zdrowia в Озімку",
    addr: "вул. Wyzwolenia 41, 46-040 Ozimek",
    note: "Вхід вільний. Запрошуємо людей із залежністю, співзалежних, ДДА та всіх, кому близька ідея тверезого життя.",
  },

  support: {
    eyebrow: "Підтримай нас",
    title: "Приєднуйся до нас або підтримай нашу працю.",
    lead: "Товариство існує завдяки членським внескам, пожертвам і грантам. Кожна форма підтримки наближає нас до відкриття Клубу тверезості, доступного щодня.",
    account: "23 1140 2004 0000 3102 8620 5578 (mBank)",
    accountNote: "У призначенні переказу впиши відповідно: «składka członkowska» (членський внесок) або «darowizna na cele statutowe» (пожертва на статутні цілі).",
    member: {
      title: "Стань членом товариства",
      body: "Членом може стати кожен, кому близька ідея тверезого життя. Приходь на п'ятничну зустріч або напиши нам — заповниш коротку членську декларацію і ти вже з нами.",
      cta: "Напиши нам щодо членства",
    },
    fee: {
      title: "Сплати внесок",
      body: "Членський внесок — основа нашої щоденної діяльності. Сплати його переказом на рахунок товариства.",
    },
    donation: {
      title: "Зроби пожертву",
      body: "Пожертва на статутні цілі підтримує роботу клубу, терапевтичну бібліотечку та події.",
    },
  },

  help: {
    title: "Потрібна допомога?",
    lead: "Зателефонуй — на іншому кінці є людина, яка розуміє.",
    phones: [
      { name: "Збишек", tel: "792473599", label: "792 473 599" },
      { name: "Пйотрек", tel: "510218363", label: "510 218 363" },
      { name: "Аня", tel: "577277157", label: "577 277 157", note: "українською" },
    ],
  },

  zones: [
    {
      id: "nowicjusz",
      photo: "img/photos/pierwszy-krok.webp",
      photoAlt: "Долоня та її тінь на світлій стіні — простягнута до іншої людини",
      icon: "sprout",
      ink: "figRun",
      name: "Зона новачка",
      tag: "Перші кроки в тверезості",
      lead: "Для людей, які саме ухвалюють рішення про тверезість — або лише замислюються над ним.",
      intro: "Початок буває найважчим. У Зоні новачка ніхто не чекає від тебе готових відповідей. Ми покажемо, як виглядає зустріч, хто тут є і як минають перші тижні тверезості. Можеш просто послухати — це теж перший крок.",
      offer: [
        "Відкриті зустрічі, на які можна прийти без попередження",
        "Особиста розмова з людиною, яка сама пройшла цей шлях",
        "Матеріали та література для початку, доступні в бібліотечці",
        "Інформація про терапію та заклади поблизу",
      ],
      quote: "Не мусиш бути готовим. Мусиш лише прийти.",
    },
    {
      id: "al-anon",
      photo: "img/photos/uscisk.webp",
      photoAlt: "Близькі люди, що обіймають одне одного",
      icon: "hands",
      ink: "walkTogether",
      name: "Зона Al-Anon",
      tag: "Для родин і близьких",
      lead: "Підтримка для співзалежних — партнерів, батьків, дітей і друзів людей, які п'ють.",
      intro: "Залежність зачіпає всю родину. Якщо живеш поруч із залежною людиною, маєш право подбати про себе. У Зоні Al-Anon зустрінеш людей, які розуміють без слів — бо були саме там, де ти є зараз.",
      offer: [
        "Групи підтримки для співзалежних",
        "Розмови про межі, почуття провини та повернення спокою",
        "Знання про механізми співзалежності",
        "Простір, де можна говорити щиро й без сорому",
      ],
      quote: "Твоє здоров'я і спокій теж важливі.",
    },
    {
      id: "dda",
      photo: "img/photos/dotyk.webp",
      photoAlt: "Дві долоні, що ніжно торкаються у напівтемряві",
      icon: "person",
      ink: "figArms",
      name: "Зона ДДА",
      tag: "Дорослі діти алкоголіків",
      lead: "Для дорослих, які виросли в домі з алкогольною проблемою.",
      intro: "Дім, у якому пили, залишає слід — навіть багато років по тому. У Зоні ДДА працюємо з тим, що ми винесли з дитинства: надмірним контролем, тривогою, труднощами з довірою. Тут це нарешті можна назвати й відкласти.",
      offer: [
        "Групи та майстер-класи для дорослих дітей алкоголіків",
        "Робота зі схемами, винесеними з рідного дому",
        "Безпечна, конфіденційна атмосфера без осуду",
        "Рекомендована література та вправи для самостійної роботи",
      ],
      quote: "Це не була твоя провина. А тепер — твій вибір.",
    },
  ],

  ui: {
    nav: {
      about: "Про нас", zones: "Зони підтримки", schedule: "Розклад", library: "Бібліотечка",
      news: "Новини", contact: "Контакт", support: "Підтримай нас", home: "Головна сторінка",
      signups: "Запишися на майстер-класи", login: "Увійти", account: "Обліковий запис", panel: "Панель",
      skip: "Перейти до змісту", start: "Початок",
    },
    footer: {
      blurb: "Спільнота тверезості, підтримки та взаємної поваги.",
      zonesTitle: "Зони підтримки", clubTitle: "Клуб", signups: "Запис на майстер-класи",
      privacy: "Політика приватності",
      fundedBy: (project, fund) => `Проєкт «${project}» співфінансовано з коштів ${fund}.`,
    },
    cookie: {
      text: "Ми використовуємо лише необхідні файли cookie, щоб сторінка працювала правильно. Не стежимо за тобою й не збираємо чутливих даних.",
      privacy: "Політика приватності", onlyNecessary: "Лише необхідні", ok: "Зрозуміло",
    },
    common: {
      readMore: "Увійди до зони", allNews: "Усі новини", browseLibrary: "Переглянь бібліотечку",
      ourStory: "Пізнай нашу історію", contactUs: "Зв'яжися з нами", meetingDetails: "Подробиці зустрічей",
      loading: "Завантаження…", available: "Доступна", borrowed: "Позичена",
    },
    ph: {
      heroHands: "Долоні багатьох людей, сплетені в коло у променях сонця",
      together: "Група друзів, що обіймаються серед полів",
      meetingHands: "Долоні групи, складені разом на тлі неба",
      reach: "Дві долоні, простягнуті одна до одної в теплому світлі",
      walk: "Група під час спільної прогулянки серед дерев",
      photo: "Фото",
    },
    home: {
      zonesEyebrow: "Три зони підтримки", zonesTitle: "Кожен знайде тут своє місце.",
      zonesLead: "Незалежно від того, чи борешся з власною залежністю, чи живеш поруч із залежною людиною, чи несеш у собі досвід дитинства — є група, яка тебе зрозуміє.",
      schedEyebrow: "Зустрічі", schedTitle: "Найближча зустріч.",
      libTitle: "Віртуальна бібліотечка",
      libLead: "Психологічна й терапевтична література, придбана в межах проєкту. Перевір, що доступне, і зарезервуй книжку на зустрічі.",
      libEmpty: "Бібліотечка саме поповнюється.",
      newsTitle: "Новини",
      newsLead: "Репортажі з майстер-класів, події та поточні повідомлення правління.",
      newsEmpty: "Незабаром з'являться перші дописи.",
    },
    cta: {
      eyebrow: "Зроби перший крок", title: "Не мусиш бути готовим. Мусиш лише прийти.",
      body: "Запишися на майстер-класи або просто приходь на найближчу відкриту зустріч. Твої дані ніде не зберігаються — потрапляють лише на скриньку Товариства.",
      signups: "Запишися на майстер-класи", member: "Стань членом товариства",
      fee: "Сплати внесок", donate: "Зроби пожертву",
    },
    zone: {
      expect: "Чого можеш очікувати", meetings: "Зустрічі цієї зони",
      checkSchedule: "Перевір повний розклад.", fullSchedule: "Повний розклад",
      signups: "Запишися на майстер-класи", signupsSub: "Безпечно й без зайвих формальностей.",
    },
    about: {
      eyebrow: "Про нас", crumb: "Про нас",
      chaos: "Хаос", work: "Праця", calm: "Спокій",
      path: "Одужання — це шлях від заплутаності до спокою. Ми не йдемо ним самі.",
      missionTitle: "Наша місія",
      mission1: "Товариство допомоги та соціальної інтеграції «Desiderata» веде в Озімку Клуб тверезості — місце, відкрите для кожного, хто хоче жити тверезо й підтримувати в цьому інших. Діємо локально, поруч із людьми, без гучних слів.",
      mission2: "Віримо, що одужання відбувається у спільноті. Тому творимо простір, вільний від осуду, де досвід однієї людини стає надією для іншої.",
      projectTitle: "Проєкт Desiderata 2.0",
      project1: (project) => `«${project}» — ініціатива, завдяки якій будуємо цифрові основи нашої спільноти: новий сайт, бібліотечку та інструменти запису на майстер-класи.`,
      project2: (fund) => `Проєкт співфінансовано з коштів ${fund}.`,
    },
    schedulePage: { eyebrow: "Зустрічі", crumb: "Розклад", title: "Зустрічаємося щоп'ятниці." },
    libraryPage: {
      eyebrow: "Віртуальна бібліотечка", crumb: "Бібліотечка",
      title: "Література, яка допомагає зрозуміти.",
      lead: "Перевір доступність і зарезервуй книжку онлайн. Видачу та повернення підтверджує клуб.",
      search: "Шукати…", reserve: "Зарезервуй", loginToReserve: "Увійди, щоб зарезервувати",
      reservedByYou: "Зарезервована тобою", unavailable: "Недоступна",
      verifyFirst: "Спершу підтверди електронну пошту.",
    },
    newsPage: {
      eyebrow: "Новини", crumb: "Новини",
      title: "Що відбувається в клубі.",
      lead: "Репортажі з майстер-класів, події, повідомлення правління та фото з наших зустрічей.",
      empty: "Поки що немає жодних новин.",
    },
    eventsPage: {
      eyebrow: "Події та майстер-класи", crumb: "Запис",
      title: "Запишися на майстер-класи.",
      lead: "Вибери подію та запишися одним кліком. Запис безпечно потрапляє до системи клубу.",
      signUp: "Запишися", loginToSign: "Увійди, щоб записатися", signedUp: "Ти записаний(-а)",
      verifyFirst: "Спершу підтверди електронну пошту (посилання ми надіслали під час реєстрації).",
    },
    supportPage: { crumb: "Підтримка", accountTitle: "Рахунок для внесків", mailSubject: "Członkostwo w Stowarzyszeniu Desiderata" },
    contact: {
      eyebrow: "Контакт", crumb: "Контакт", title: "Озвися до нас.",
      addressTitle: "Адреса", emailTitle: "Ел. пошта", phonesTitle: "Телефони підтримки",
      meetingsTitle: "Зустрічі",
      meetingsLines: ["П'ятниці о 17:00 — вхід вільний", "Klub Zdrowia в Озімку, вул. Wyzwolenia 41"],
      privacyTitle: "Дані та приватність",
      privacyLines: ["Не збираємо чутливих даних.", "Повідомлення потрапляють лише на нашу скриньку."],
      rep: "Представник",
    },
    privacy: {
      eyebrow: "Політика приватності", crumb: "Політика приватності", title: "Твої дані в безпеці.",
      sections: [
        { h: "Адміністратор даних", p: (org) => `Адміністратором є ${org.full}, ${org.addr}, контакт: ${org.email}.` },
        { h: "Які дані обробляємо", p: () => "Під час створення облікового запису обробляємо ім'я/псевдонім та адресу електронної пошти. Записи на події та резервації книжок пов'язані з твоїм обліковим записом." },
        { h: "Правова підстава та мета", p: () => "Дані обробляємо на підставі твоєї згоди (ст. 6 п. 1 літ. a GDPR) для обслуговування облікового запису, записів на події та резервацій бібліотечки." },
        { h: "Суб'єкт обробки", p: () => "Дані зберігаємо в сервісі Google Firebase (Google Cloud) як суб'єкті обробки, в інфраструктурі ЄС." },
        { h: "Твої права", p: () => "Маєш право на доступ, виправлення та видалення даних. Обліковий запис можеш видалити самостійно у вкладці «Обліковий запис» або написавши нам." },
        { h: "Період зберігання", p: () => "Дані зберігаємо до видалення облікового запису або відкликання згоди." },
        { h: "Безпека", p: () => "З'єднання шифроване (HTTPS). Доступ до даних захищають правила безпеки; дані бачить лише їхній власник та уповноважене правління клубу." },
      ],
      note: "Ця Політика приватності стосується сервісу з обліковими записами користувачів. Діє від моменту запуску системи реєстрації та входу.",
    },
  },

  schedule: [
    { day: "П'ятниця", dayN: 5, time: "17:00", group: "Зустріч Клубу тверезості", zone: "Відкрита зустріч", room: "Klub Zdrowia, вул. Wyzwolenia 41" },
  ],
};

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
