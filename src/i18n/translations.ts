import { EyeTrackerSceneCopy } from '../components/EyeTrackerScene';

export type Language = 'en' | 'nl';
export type PageRoute = 'home' | 'product' | 'about';

export interface TranslationContent {
  nav: {
    home: string;
    product: string;
    about: string;
    menuOpen: string;
    menuClose: string;
    languageLabel: string;
  };
  scene3d: EyeTrackerSceneCopy;
  home: {
    kicker: string;
    heroTitle: string;
    heroBody: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    pillars: {
      index: string;
      title: string;
      description: string;
    }[];
    interactiveSectionEyebrow: string;
    interactiveSectionTitle: string;
    interactiveSectionBody: string;
    interactiveSectionCta: string;
    notifyTitle: string;
    notifyBody: string;
    notifyPlaceholder: string;
    notifySubmit: string;
    notifyError: string;
    notifySuccess: string;
  };
  product: {
    statusMeta: string;
    title: string;
    lead: string;
    constructionNoticeTitle: string;
    constructionNoticeBody: string;
    upcomingItems: {
      index: string;
      title: string;
      description: string;
    }[];
    backToDemoCta: string;
    contactStudioCta: string;
    notifyTitle: string;
    notifyBody: string;
    notifyPlaceholder: string;
    notifySubmit: string;
    notifyError: string;
    notifySuccess: string;
  };
  about: {
    meta: string;
    title: string;
    lead: string;
    studioImageAlt: string;
    storyTitle: string;
    storyParagraphs: string[];
    principlesTitle: string;
    principles: {
      index: string;
      title: string;
      description: string;
    }[];
    facts: {
      label: string;
      value: string;
    }[];
    contactTitle: string;
    contactBody: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    validationError: string;
    successMessage: string;
    addressLabel: string;
    addressLines: string[];
    directEmailLabel: string;
    phoneLabel: string;
    registrationLabel: string;
    mapTitle: string;
    mapCta: string;
  };
  footer: {
    tagline: string;
    studioLocation: string;
    rights: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    nav: {
      home: 'Home',
      product: 'Product',
      about: 'About Us',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      languageLabel: 'Language',
    },
    scene3d: {
      badge: 'Interactive 3D Gaze Optics',
      hint: 'Move cursor to steer gaze · Drag to orbit',
      hideControls: 'Hide controls',
      showControls: 'Show controls',
      modeLabel: 'View mode',
      modeTracking: 'Gaze Tracking',
      modeExploded: 'Exploded View',
      finishLabel: 'Finish',
      finishWave: 'Wave Blue',
      finishAsh: 'Dawn Ash',
      resetView: 'Reset view',
      fallbackTitle: '3D Optical Preview',
      fallbackBody: 'WebGL is disabled in this browser environment.',
    },
    home: {
      kicker: 'Optical Gaze Hardware · Tilburg, NL',
      heroTitle: 'Precision eye tracking in calm physical form.',
      heroBody:
        'We are building an unobtrusive desktop eye-tracking instrument in Wave Blue aluminum and Dawn Ash ceramic—designed for human research, accessibility, and natural gaze interaction.',
      heroPrimaryCta: 'Product Roadmap',
      heroSecondaryCta: 'About Our Studio',
      pillars: [
        {
          index: '01.',
          title: 'Binocular Optical Array',
          description:
            'Dual infrared sensor lenses and calibrated micro-emitters track gaze convergence smoothly without wearable headgear.',
        },
        {
          index: '02.',
          title: 'Zero Visual Distraction',
          description:
            'Matte Wave Blue anodized housing prevents screen glare while Dawn Ash ceramic grounds the bar on your desk.',
        },
        {
          index: '03.',
          title: 'Product Details Soon',
          description:
            'Full technical specifications and SDK documentation are being prepared on our Product page ahead of release.',
        },
      ],
      interactiveSectionEyebrow: 'Interactive 3D Preview',
      interactiveSectionTitle: 'Inspect the optical assembly and gaze convergence.',
      interactiveSectionBody:
        'Move your pointer across the 3D scene above to guide the binocular focal reticle in real time, switch between Wave Blue and Dawn Ash finishes, or open the exploded hardware layers.',
      interactiveSectionCta: 'View product status',
      notifyTitle: 'Follow the product release',
      notifyBody:
        'Leave your email to be notified as soon as the full product page and technical dossier go live.',
      notifyPlaceholder: 'name@company.com',
      notifySubmit: 'Notify Me',
      notifyError: 'Please enter a valid email address.',
      notifySuccess: 'Thank you. You will receive a single update when the product page opens.',
    },
    product: {
      statusMeta: 'Product Page · In Preparation · Eye-Tracking System',
      title: 'Product documentation is currently under construction.',
      lead: 'We are finalizing hardware testing, optical specifications, and early-access kits for our eye-tracking bar. Full details will be added to this page shortly.',
      constructionNoticeTitle: 'Upcoming release modules',
      constructionNoticeBody:
        'This section is structured so each hardware spec, SDK resource, and optical benchmark can be published as soon as validation wraps up in Tilburg.',
      upcomingItems: [
        {
          index: '01.',
          title: 'Optical & Sampling Specifications',
          description:
            'Sampling frequency, operating distance envelope, and binocular accuracy figures under controlled lighting.',
        },
        {
          index: '02.',
          title: 'Developer SDK & Calibration Tools',
          description:
            'Cross-platform gaze stream APIs, open calibration routines, and research export formats.',
        },
        {
          index: '03.',
          title: 'Pre-Order Allocation & Pricing',
          description:
            'Batch availability, academic studio licensing, and delivery timelines for European and international orders.',
        },
      ],
      backToDemoCta: 'Explore 3D Preview on Home',
      contactStudioCta: 'Contact Our Team',
      notifyTitle: 'Get notified when this page updates',
      notifyBody:
        'Enter your email address to receive an update the moment full eye-tracking specifications are published.',
      notifyPlaceholder: 'you@organization.com',
      notifySubmit: 'Notify Me',
      notifyError: 'Please enter a valid email address.',
      notifySuccess: 'Recorded. We will notify you once the product page is complete.',
    },
    about: {
      meta: 'Our Studio · Tilburg, Netherlands · Eye-Tracking & Optics',
      title: 'Calm instruments for studying human attention.',
      lead: 'Waveiot.tech B.V. is an independent hardware and optics company based in Tilburg, the Netherlands. We design precision eye-tracking tools that belong naturally on modern desks.',
      studioImageAlt:
        'Designers reviewing Wave Blue and Dawn Ash material samples inside our daylight-filled studio.',
      storyTitle: 'Why we build eye trackers',
      storyParagraphs: [
        'Traditional gaze-tracking hardware often looks clinical and intrusive—covered in glossy plastic, bright indicator LEDs, and bulky mounts that change how people naturally behave in front of a screen.',
        'We started WaveloT.tech to craft eye-tracking equipment with architectural restraint. By pairing precision infrared optics with matte Wave Blue aluminum and Dawn Ash ceramic, our instruments remain quiet in the room while capturing clean, reliable gaze data.',
      ],
      principlesTitle: 'Studio Principles',
      principles: [
        {
          index: '01.',
          title: 'Unobtrusive Presence',
          description:
            'Subjects and users behave most naturally when the hardware disappears into their workspace.',
        },
        {
          index: '02.',
          title: 'Transparent Optics',
          description:
            'Clean calibration pipelines and verifiable gaze coordinates without opaque black-box filtering.',
        },
        {
          index: '03.',
          title: 'Long-Term Serviceability',
          description:
            'Modular optical assemblies built with durable European fasteners so labs can rely on them for years.',
        },
      ],
      facts: [
        { label: 'Company Base', value: 'Tilburg, NL' },
        { label: 'Focus Area', value: 'Desktop Eye Tracking' },
        { label: 'KvK Registration', value: '82284148' },
      ],
      contactTitle: 'Get in touch',
      contactBody:
        'For research pilot inquiries, accessibility partnerships, or early hardware demos, send us a direct note.',
      nameLabel: 'Name',
      namePlaceholder: 'Your full name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@company.nl',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell us briefly about your eye-tracking use case...',
      submitLabel: 'Send Message',
      validationError: 'Please complete your name, a valid email address, and a short message.',
      successMessage: 'Thank you for writing. Our studio team will reply within two business days.',
      addressLabel: 'Post Address',
      addressLines: [
        'Waveiot.tech B.V.',
        'Renkumlaan 117',
        '5035 EC, Tilburg',
        'Netherlands, Europe',
      ],
      directEmailLabel: 'Email',
      phoneLabel: 'Phone',
      registrationLabel: 'KvK & BTW',
      mapTitle: 'Location · Google Maps',
      mapCta: 'Open in Google Maps',
    },
    footer: {
      tagline: 'Precision eye-tracking hardware in Wave Blue and Dawn Ash.',
      studioLocation: 'Tilburg, The Netherlands',
      rights: 'Waveiot.tech B.V. All rights reserved.',
    },
  },
  nl: {
    nav: {
      home: 'Home',
      product: 'Product',
      about: 'Over ons',
      menuOpen: 'Menu openen',
      menuClose: 'Menu sluiten',
      languageLabel: 'Taal',
    },
    scene3d: {
      badge: 'Interactieve 3D Oogoptiek',
      hint: 'Beweeg cursor voor blikrichting · Sleep om te draaien',
      hideControls: 'Verberg bediening',
      showControls: 'Toon bediening',
      modeLabel: 'Weergave',
      modeTracking: 'Bliktracking',
      modeExploded: 'Opengewerkt',
      finishLabel: 'Afwerking',
      finishWave: 'Golfblauw',
      finishAsh: 'Licht As',
      resetView: 'Herstel aanzicht',
      fallbackTitle: '3D Optische Weergave',
      fallbackBody: 'WebGL is uitgeschakeld in deze browseromgeving.',
    },
    home: {
      kicker: 'Optische Eye-Tracking Hardware · Tilburg, NL',
      heroTitle: 'Nauwkeurige oogtracking in een rustige fysieke vorm.',
      heroBody:
        'Wij ontwikkelen een onopvallend desktop eye-tracking instrument in Golfblauw aluminium en Licht As keramiek—ontworpen voor onderzoek, toegankelijkheid en natuurlijke interactie.',
      heroPrimaryCta: 'Productstatus bekijken',
      heroSecondaryCta: 'Over onze studio',
      pillars: [
        {
          index: '01.',
          title: 'Binoculaire optiek',
          description:
            'Dubbele infraroodlenzen en gekalibreerde micro-emitters volgen de blikrichting vloeiend zonder hoofdband of bril.',
        },
        {
          index: '02.',
          title: 'Geen visuele ruis',
          description:
            'Mat Golfblauw geanodiseerd aluminium voorkomt schermreflecties terwijl Licht As keramiek stabiliteit biedt op het bureau.',
        },
        {
          index: '03.',
          title: 'Productdetails volgen',
          description:
            'Volledige technische specificaties en SDK-documentatie worden momenteel klaargemaakt op onze productpagina.',
        },
      ],
      interactiveSectionEyebrow: 'Interactieve 3D-voorvertoning',
      interactiveSectionTitle: 'Bekijk de optische opbouw en blikconvergentie.',
      interactiveSectionBody:
        'Beweeg je cursor door de 3D-weergave hierboven om het binoculaire richtpunt live te sturen, wissel tussen Golfblauw en Licht As, of bekijk het opengewerkte hardwaremodel.',
      interactiveSectionCta: 'Bekijk productstatus',
      notifyTitle: 'Volg de productlancering',
      notifyBody:
        'Laat je e-mailadres achter om bericht te ontvangen zodra de volledige productpagina live gaat.',
      notifyPlaceholder: 'naam@bedrijf.nl',
      notifySubmit: 'Houd mij op de hoogte',
      notifyError: 'Vul een geldig e-mailadres in.',
      notifySuccess: 'Bedankt. Je ontvangt één bericht zodra de productpagina gereed is.',
    },
    product: {
      statusMeta: 'Productpagina · In voorbereiding · Eye-Tracking Systeem',
      title: 'De productpagina is momenteel in opbouw.',
      lead: 'We ronden momenteel de hardwaretests, optische specificaties en vroege testkits voor onze eye-tracker af. Binnenkort voegen we hier alle details toe.',
      constructionNoticeTitle: 'Aankomende onderdelen',
      constructionNoticeBody:
        'Deze sectie is zo ingericht dat specificaties, SDK-documentatie en meetresultaten direct gepubliceerd kunnen worden zodra de validatie in Tilburg is afgerond.',
      upcomingItems: [
        {
          index: '01.',
          title: 'Optische & sample-specificaties',
          description:
            'Meetfrequentie, werkafstand en binoculaire nauwkeurigheid onder gecontroleerd omgevingslicht.',
        },
        {
          index: '02.',
          title: 'Ontwikkelaars-SDK & kalibratie',
          description:
            'Platformonafhankelijke gaze-stream API’s, open kalibratieroutines en exportformaten voor onderzoek.',
        },
        {
          index: '03.',
          title: 'Beschikbaarheid & voorverkoop',
          description:
            'Oplagegegevens, academische licenties en levertijden voor Europese en internationale bestellingen.',
        },
      ],
      backToDemoCta: 'Bekijk 3D-demo op Home',
      contactStudioCta: 'Neem contact op',
      notifyTitle: 'Ontvang bericht bij publicatie',
      notifyBody:
        'Vul je e-mailadres in om automatisch bericht te krijgen zodra alle eye-tracking specificaties online staan.',
      notifyPlaceholder: 'jij@organisatie.nl',
      notifySubmit: 'Houd mij op de hoogte',
      notifyError: 'Vul een geldig e-mailadres in.',
      notifySuccess: 'Genoteerd. We informeren je zodra de productpagina volledig gevuld is.',
    },
    about: {
      meta: 'Onze Studio · Tilburg, Nederland · Eye-Tracking & Optiek',
      title: 'Rustige instrumenten om menselijke aandacht te meten.',
      lead: 'Waveiot.tech B.V. is een onafhankelijk hardware- en optiekbedrijf in Tilburg, Nederland. Wij ontwerpen nauwkeurige eye-tracking apparatuur die vanzelfsprekend past op moderne werkplekken.',
      studioImageAlt:
        'Ontwerpers bekijken Golfblauwe en Licht As materiaalstalen in onze studio.',
      storyTitle: 'Waarom we eye-trackers bouwen',
      storyParagraphs: [
        'Traditionele oogvolgsystemen ogen vaak klinisch en opdringerig—met glanzend plastic, felle lampjes en grote houders die het natuurlijke kijkgedrag voor een scherm beïnvloeden.',
        'We zijn WaveloT.tech begonnen om eye-tracking instrumenten te maken met architecturale terughoudendheid. Door precieze infraroodoptiek te combineren met mat Golfblauw aluminium en Licht As keramiek blijft het apparaat onopvallend terwijl het betrouwbare data vastlegt.',
      ],
      principlesTitle: 'Studioprincipes',
      principles: [
        {
          index: '01.',
          title: 'Onopvallende aanwezigheid',
          description:
            'Deelnemers en gebruikers kijken het meest natuurlijk wanneer hardware wegvalt in de werkomgeving.',
        },
        {
          index: '02.',
          title: 'Transparante optiek',
          description:
            'Heldere kalibratiepijplijnen en verifieerbare blikcoördinaten zonder verborgen black-box filtering.',
        },
        {
          index: '03.',
          title: 'Duurzaam onderhoudbaar',
          description:
            'Modulaire optische componenten met standaard Europese bevestigingen voor jarenlang betrouwbaar gebruik.',
        },
      ],
      facts: [
        { label: 'Vestiging', value: 'Tilburg, NL' },
        { label: 'Specialisatie', value: 'Desktop Eye-Tracking' },
        { label: 'KvK-nummer', value: '82284148' },
      ],
      contactTitle: 'Neem contact op',
      contactBody:
        'Voor onderzoeksprojecten, toegankelijkheidspartnerschappen of een vroege hardware-demonstratie kun je ons rechtstreeks schrijven.',
      nameLabel: 'Naam',
      namePlaceholder: 'Je volledige naam',
      emailLabel: 'E-mailadres',
      emailPlaceholder: 'jij@bedrijf.nl',
      messageLabel: 'Bericht',
      messagePlaceholder: 'Vertel kort iets over jouw toepassing voor eye-tracking...',
      submitLabel: 'Verstuur bericht',
      validationError: 'Vul je naam, een geldig e-mailadres en een kort bericht in.',
      successMessage: 'Bedankt voor je bericht. Ons team reageert binnen twee werkdagen.',
      addressLabel: 'Postadres',
      addressLines: [
        'Waveiot.tech B.V.',
        'Renkumlaan 117',
        '5035 EC, Tilburg',
        'Netherlands, Europe',
      ],
      directEmailLabel: 'E-mailadres',
      phoneLabel: 'Telefoon',
      registrationLabel: 'KvK & BTW',
      mapTitle: 'Locatie · Google Maps',
      mapCta: 'Open in Google Maps',
    },
    footer: {
      tagline: 'Nauwkeurige eye-tracking hardware in Golfblauw en Licht As.',
      studioLocation: 'Tilburg, Nederland',
      rights: 'Waveiot.tech B.V. Alle rechten voorbehouden.',
    },
  },
};
