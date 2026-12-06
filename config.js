/**
 * Site Configuration — Marco Lanteri Photography
 * Edit your contact details, WhatsApp Business number, and photo list here.
 */

window.SITE_CONFIG = {
  // Base URL for photos:
  // - Keep "" for local preview (loads from ./photos/...)
  // - Set to your Cloudflare R2 public URL (e.g. "https://pub-xxxx.r2.dev" or "https://photos.marcolanteri.com")
  photoBaseUrl: "https://pub-e4b09734ee884fbc91971e0c87a63e75.r2.dev",

  // About section carousel (main portrait + behind-the-scenes)
  aboutCarousel: [
    { src: "photos/about-marco.jpg", alt: "Marco Lanteri" },
    { src: "photos/bts/05_street-neon.jpg", alt: "Behind the scenes — street photography" },
    { src: "photos/bts/04_camogli-action.jpg", alt: "Behind the scenes — in action" },
    { src: "photos/bts/01_gimbal-snow.jpg", alt: "Behind the scenes — alpine blue hour" },
    { src: "photos/bts/02_tripod-ninh-binh.jpg", alt: "Behind the scenes — on location" }
  ],

  contact: {
    // Leave empty "" to hide the Email card for now
    email: "",
    instagramHandle: "@marcolanteriphoto",
    instagramUrl: "https://instagram.com/marcolanteriphoto",
    // WhatsApp number in international format without '+' or spaces
    whatsappNumber: "41774996668",
    whatsappDisplay: "+41 77 499 66 68"
  },

  /**
   * Portfolio Photos
   * Drop your optimized images into photos/portraits/, photos/events/, or photos/urban/
   * and update the `src` paths below.
   * Categories: "portraits" | "events" | "urban"
   * Aspect (used for placeholder preview until image file exists): "portrait" | "landscape" | "square"
   */
  photos: [
    // --- PORTRAITS ---
    {
      category: "portraits",
      src: "photos/portraits/portrait-01.jpg",
      title: "Afternoon Light",
      location: "Hanoi, Vietnam",
      aspect: "portrait"
    },
    {
      category: "portraits",
      src: "photos/portraits/portrait-02.jpg",
      title: "Golden Hour Portrait",
      location: "Hanoi, Vietnam",
      aspect: "landscape"
    },
    {
      category: "portraits",
      src: "photos/portraits/portrait-03.jpg",
      title: "Evening Balustrade",
      location: "Hanoi, Vietnam",
      aspect: "portrait"
    },
    {
      category: "portraits",
      src: "photos/portraits/portrait-04.jpg",
      title: "Warm Side Light",
      location: "Switzerland",
      aspect: "portrait"
    },
    {
      category: "portraits",
      src: "photos/portraits/portrait-07.jpg",
      title: "Amber Night Gaze",
      location: "Switzerland",
      aspect: "portrait"
    },
    {
      category: "portraits",
      src: "photos/portraits/portrait-08.jpg",
      title: "Warm Evening Portrait",
      location: "Italy",
      aspect: "portrait"
    },
    {
      category: "portraits",
      src: "photos/portraits/portrait-09.jpg",
      title: "Calligraphy Master",
      location: "Hanoi, Vietnam",
      aspect: "portrait"
    },
    {
      category: "portraits",
      src: "photos/portraits/portrait-10.jpg",
      title: "Natural Light Portrait",
      location: "Italy",
      aspect: "portrait"
    },
    {
      category: "portraits",
      src: "photos/portraits/portrait-11.jpg",
      title: "Candid Laugh",
      location: "Italy",
      aspect: "landscape"
    },

    // --- EVENTS ---
    {
      category: "events",
      src: "photos/events/event-01.jpg",
      title: "Terrace Celebration",
      location: "Italy",
      aspect: "portrait"
    },
    {
      category: "events",
      src: "photos/events/event-02.jpg",
      title: "Warm Embrace",
      location: "Italy",
      aspect: "portrait"
    },
    {
      category: "events",
      src: "photos/events/event-03.jpg",
      title: "Graduation Day",
      location: "Milan",
      aspect: "landscape"
    },
    {
      category: "events",
      src: "photos/events/event-05.jpg",
      title: "Candid Moment",
      location: "Milan",
      aspect: "landscape"
    },
    {
      category: "events",
      src: "photos/events/event-06.jpg",
      title: "Evening Networking",
      location: "Zurich",
      aspect: "landscape"
    },
    {
      category: "events",
      src: "photos/events/event-07.jpg",
      title: "Candlelight Conversation",
      location: "Zurich",
      aspect: "portrait"
    },
    {
      category: "events",
      src: "photos/events/event-08.jpg",
      title: "Birthday Toast",
      location: "Italy",
      aspect: "portrait"
    },

    // --- URBAN & ACTION ---
    {
      category: "urban",
      src: "photos/urban/urban-01.jpg",
      title: "Concrete & Ollie",
      location: "Zurich",
      aspect: "landscape"
    },
    {
      category: "urban",
      src: "photos/urban/urban-02.jpg",
      title: "Limmat Blue Hour",
      location: "Zurich",
      aspect: "landscape"
    },
    {
      category: "urban",
      src: "photos/urban/urban-03.jpg",
      title: "Barceloneta Mid-Air",
      location: "Barcelona",
      aspect: "portrait"
    },
    {
      category: "urban",
      src: "photos/urban/urban-04.jpg",
      title: "Peacock in Flight",
      location: "Genova, Italy",
      aspect: "landscape"
    },
    {
      category: "urban",
      src: "photos/urban/urban-05.jpg",
      title: "Sunset Rooftop",
      location: "Genova, Italy",
      aspect: "landscape"
    },
    {
      category: "urban",
      src: "photos/urban/urban-06.jpg",
      title: "Glassy Wave",
      location: "Santa Cruz, California",
      aspect: "landscape"
    },
    {
      category: "urban",
      src: "photos/urban/urban-07.jpg",
      title: "Sunset Carve",
      location: "Santa Cruz, California",
      aspect: "landscape"
    },

    // --- COMMERCIAL ---
    {
      category: "commercial",
      src: "photos/commercial/commercial-01.jpg",
      title: "Crystal Splash",
      location: "Studio",
      aspect: "portrait"
    },
    {
      category: "commercial",
      src: "photos/commercial/commercial-02.jpg",
      title: "Cocktail Splash",
      location: "Studio",
      aspect: "portrait"
    },
    {
      category: "commercial",
      src: "photos/commercial/commercial-03.jpg",
      title: "Ice & Wood",
      location: "Studio",
      aspect: "portrait"
    }
  ],

  translations: {
    en: {
      "nav.portfolio": "Portfolio",
      "nav.about": "About",
      "nav.contact": "Contact",
      "hero.location": "ZURICH · SWITZERLAND",
      "hero.title": "Portraits, Events & Urban Storytelling.",
      "hero.subtitle": "Natural light, authentic expressions, and clean editorial aesthetics — capturing people and moments across Zurich and Switzerland.",
      "hero.ctaWork": "View Selected Work",
      "hero.ctaContact": "Get in Touch",
      "portfolio.heading": "Selected Work",
      "portfolio.all": "All",
      "portfolio.portraits": "Portraits",
      "portfolio.events": "Events",
      "portfolio.urban": "Urban & Action",
      "portfolio.commercial": "Commercial",
      "about.eyebrow": "ABOUT",
      "about.heading": "Behind the lens",
      "about.p1": "I'm Marco, an Italian photographer based in Zurich. My approach blends technical precision with a relaxed, unobtrusive presence — letting real expressions and genuine atmosphere lead every frame.",
      "about.p2": "Whether it's an individual portrait session, a private celebration, or a corporate event, my goal is to deliver timeless, true-to-life images you'll want to revisit for years.",
      "about.gear": "Shooting on flagship Sony full-frame systems with dual backup bodies and studio lighting — built for low-light events, fast action, and high-resolution editorial work.",
      "about.languages": "Available in English, Italiano, and Español.",
      "services.eyebrow": "SERVICES",
      "services.portraitsTitle": "Portraits & Personal Branding",
      "services.portraitsDesc": "Outdoor lifestyle portraits, LinkedIn & executive headshots, and creative solo sessions in Zurich.",
      "services.eventsTitle": "Private & Corporate Events",
      "services.eventsDesc": "Candid documentary coverage for talks, company gatherings, baptisms, graduations, and intimate celebrations.",
      "services.urbanTitle": "Urban & Action",
      "services.urbanDesc": "Dynamic editorial, sports, and night-time urban photography with crisp motion freeze and cinematic light.",
      "contact.eyebrow": "CONTACT",
      "contact.heading": "Let's work together",
      "contact.lead": "Planning a portrait session or an upcoming event in Zurich? Reach out with your date and idea — I usually reply within 24 hours.",
      "contact.emailLabel": "Email",
      "contact.copyEmail": "Copy email",
      "contact.copied": "Copied!",
      "contact.igHint": "DM for quick inquiries →",
      "contact.waHint": "Message directly →",
      "footer.location": "Zurich, Switzerland"
    },

    de: {
      "nav.portfolio": "Portfolio",
      "nav.about": "Über mich",
      "nav.contact": "Kontakt",
      "hero.location": "ZÜRICH · SCHWEIZ",
      "hero.title": "Porträts, Events & Urban Storytelling.",
      "hero.subtitle": "Natürliches Licht, authentische Ausdrücke und eine klare, redaktionelle Bildsprache — für Menschen und Momente in Zürich und der ganzen Schweiz.",
      "hero.ctaWork": "Ausgewählte Arbeiten",
      "hero.ctaContact": "Kontakt aufnehmen",
      "portfolio.heading": "Ausgewählte Arbeiten",
      "portfolio.all": "Alle",
      "portfolio.portraits": "Porträts",
      "portfolio.events": "Events",
      "portfolio.urban": "Urban & Action",
      "portfolio.commercial": "Commercial",
      "about.eyebrow": "ÜBER MICH",
      "about.heading": "Hinter der Kamera",
      "about.p1": "Ich bin Marco, ein italienischer Fotograf mit Basis in Zürich. Mein Stil verbindet technische Präzision mit einer entspannten, unaufdringlichen Präsenz — damit echte Emotionen und Atmosphäre im Mittelpunkt stehen.",
      "about.p2": "Ob individuelles Porträt-Shooting, private Feier oder Corporate Event: Mein Ziel sind zeitlose, natürliche Bilder, die man auch Jahre später gerne anschaut.",
      "about.gear": "Ich fotografiere mit professionellen Sony-Vollformat-Systemen, doppelten Backup-Kameras und mobilem Studioblitz — zuverlässig für Low-Light-Events, schnelle Action und hochauflösende Editorial-Aufnahmen.",
      "about.languages": "Verfügbar auf English, Italiano und Español.",
      "services.eyebrow": "LEISTUNGEN",
      "services.portraitsTitle": "Porträts & Personal Branding",
      "services.portraitsDesc": "Outdoor-Lifestyle-Porträts, LinkedIn- & Business-Porträts sowie kreative Einzelshootings in Zürich.",
      "services.eventsTitle": "Private & Corporate Events",
      "services.eventsDesc": "Dokumentarische Begleitung für Talks, Firmenanlässe, Taufen, Abschlussfeiern und private Feste.",
      "services.urbanTitle": "Urban & Action",
      "services.urbanDesc": "Dynamische Editorial-, Sport- und Nachtfotografie mit präzisem Timing und atmosphärischem Licht.",
      "contact.eyebrow": "KONTAKT",
      "contact.heading": "Lass uns zusammenarbeiten",
      "contact.lead": "Planst du ein Porträt-Shooting oder ein Event in Zürich? Schreib mir gerne mit Datum und Idee — ich antworte in der Regel innerhalb von 24 Stunden.",
      "contact.emailLabel": "E-Mail",
      "contact.copyEmail": "E-Mail kopieren",
      "contact.copied": "Kopiert!",
      "contact.igHint": "DM für schnelle Anfragen →",
      "contact.waHint": "Direkt schreiben →",
      "footer.location": "Zürich, Schweiz"
    },

    it: {
      "nav.portfolio": "Portfolio",
      "nav.about": "Chi sono",
      "nav.contact": "Contatti",
      "hero.location": "ZURIGO · SVIZZERA",
      "hero.title": "Ritratti, Eventi & Urban Storytelling.",
      "hero.subtitle": "Luce naturale, espressioni autentiche ed estetica editoriale pulita — per raccontare persone e momenti a Zurigo e in tutta la Svizzera.",
      "hero.ctaWork": "Guarda i lavori",
      "hero.ctaContact": "Contattami",
      "portfolio.heading": "Lavori selezionati",
      "portfolio.all": "Tutti",
      "portfolio.portraits": "Ritratti",
      "portfolio.events": "Eventi",
      "portfolio.urban": "Urban & Action",
      "portfolio.commercial": "Commercial",
      "about.eyebrow": "CHI SONO",
      "about.heading": "Dietro l'obiettivo",
      "about.p1": "Sono Marco, fotografo italiano di base a Zurigo. Il mio approccio unisce precisione tecnica e una presenza discreta e rilassata, lasciando spazio a espressioni vere e atmosfera autentica.",
      "about.p2": "Che si tratti di una sessione ritratti, una festa privata o un evento aziendale, il mio obiettivo è consegnare immagini senza tempo e naturali, belle da rivedere anche a distanza di anni.",
      "about.gear": "Lavoro con sistemi Sony full-frame di fascia ammiraglia, doppio corpo macchina di backup e illuminazione da studio portatile — pronti per eventi in poca luce, azione rapida e stampe editoriali ad alta risoluzione.",
      "about.languages": "Disponibile in Italiano, English e Español.",
      "services.eyebrow": "SERVIZI",
      "services.portraitsTitle": "Ritratti & Personal Branding",
      "services.portraitsDesc": "Ritratti lifestyle in esterno, headshot per LinkedIn e personal branding, e sessioni creative a Zurigo.",
      "services.eventsTitle": "Eventi Privati & Aziendali",
      "services.eventsDesc": "Reportage spontaneo per talk, eventi aziendali, battesimi, lauree e celebrazioni private.",
      "services.urbanTitle": "Urban & Action",
      "services.urbanDesc": "Fotografia editoriale, sportiva e notturna con luce cinematografica e azione congelata al millesimo.",
      "contact.eyebrow": "CONTATTI",
      "contact.heading": "Lavoriamo insieme",
      "contact.lead": "Stai organizzando uno shooting o un evento a Zurigo? Scrivimi con data e idea — di solito rispondo entro 24 ore.",
      "contact.emailLabel": "Email",
      "contact.copyEmail": "Copia email",
      "contact.copied": "Copiata!",
      "contact.igHint": "DM per richieste rapide →",
      "contact.waHint": "Scrivimi su WhatsApp →",
      "footer.location": "Zurigo, Svizzera"
    }
  }
};
