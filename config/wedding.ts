/* ============================================================================
   WEDDING WEBSITE — CONTENT FILE
   ============================================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.

   Every word, photo, video, the music, the colours and the map link are set
   here. Media paths point inside the /public folder, so
   "/assets/images/background.jpg" is the file  public/assets/images/background.jpg

   • To add a line break inside any text, type:  <br>
   • Gujarati and English can both be typed directly; each gets its own
     typeface automatically.
   • Leave any line as ""  and it disappears from the page completely.
   ========================================================================= */

export type Photo = {
  image: string;
  width?: number;
  height?: number;
  name: string;
  caption?: string;
};

export type WeddingEvent = {
  /** optional artwork for the front of the card; without it a lettered card is drawn */
  image?: string;
  full?: string;
  width?: number;
  height?: number;
  /** artwork drawn BEHIND the lettered front: the card's words are written over it */
  backdrop?: string;
  /** a styling theme for the whole card, e.g. "carnival" (see globals.css) */
  theme?: string;
  title: string;
  /** small line above the title on the card */
  tagline?: string;
  text?: string;
  date?: string;
  /** Vikram Samvat tithi */
  tithi?: string;
  programme?: { name: string; time: string; place?: string }[];
  /** optional heading above the venue, instead of "Venue" */
  venueLabel?: string;
  venue?: string;
  /** Google Maps link for this function's venue; shows a button on the card's back */
  mapsLink?: string;
  dressCode?: string;
  colour?: string;
};

export type Family = {
  side?: string;
  familyName: string;
  parents?: string;
  note?: string;
};

export const wedding = {
  /* 1. THE BASICS */
  couple: {
    groomName: "ચિ. મનન",
    brideName: "ચિ. રીત્વા",
    separator: "♥\uFE0E", // \uFE0E keeps the heart gold instead of a red emoji
    hashtag: "#ManનીRit", // set to "" to hide it everywhere
    weddingDate: "મંગળવાર, તા. ૨૬ જાન્યુઆરી, ૨૦૨૭",
    browserTitle: "ચિ. મનન ♥ ચિ. રીત્વા — શ્રી જૈન વિવાહ સંસ્કાર",
    description:
      "શ્રી મીનાક્ષીબેન શાંતિલાલ સંઘવી પરિવાર આપનું હાર્દિક સ્વાગત કરે છે.",
    /* the #ManનીRit logo, background removed. Used on the opening screen and
       in the footer. The full-size PNG is assets/ManniRit-logo-transparent.png */
    logo: "/assets/images/logo/manani-rit-logo.webp",
    logoAlt: "#ManનીRit — Manan & Ritva",
  },

  /* 1b. LINK PREVIEW — what WhatsApp, Instagram, Facebook etc. show when the
     link is shared. siteUrl: the live address of the site, e.g.
     "https://manan-ritva.vercel.app". Left empty, Vercel's own address is used.
     image: 1200×630, under 300 KB. */
  share: {
    siteUrl: "https://sanghavi-family-invitation.vercel.app",
    title: "ચિ. મનન ♥ ચિ. રીત્વા — શ્રી જૈન વિવાહ સંસ્કાર",
    description:
      "આપ સૌને અમારા શુભ લગ્નોત્સવમાં પધારવા ભાવભર્યું આમંત્રણ · " +
      "૨૪ – ૨૬ જાન્યુઆરી, ૨૦૨૭ · અમદાવાદ",
    image: "/assets/images/share/whatsapp-preview.jpg",
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt:
      "Manan & Ritva — Jain wedding invitation, 24–26 January 2027, Ahmedabad",
    siteName: "#ManનીRit",
  },

  /* 2. OPENING SCREEN */
  opening: {
    backgroundImage: "/assets/images/background.jpg",
    eyebrow: "॥ શ્રી જૈન વિવાહ સંસ્કાર ॥",
    subLine: "આત્મીય સ્નેહી સ્વજનશ્રી,",
    // Kept empty so the scratch card's date stays a surprise.
    dateLine: "",
    showLogo: true, // the logo above the names
    /* The logo builds itself when the page opens, then stays as the still logo.
       Two copies of the same transparent animation: WebM for Chrome/Android,
       HEVC .mov for iPhone and Safari. Set both to "" for the still logo only. */
    logoAnimation: {
      webm: "/assets/videos/logo-animation.webm",
      mov: "/assets/videos/logo-animation.mov",
    },
    buttonText: "Open Invitation",
    hintText: "Best experienced with sound on",
  },

  /* 3. INTRO ANIMATION VIDEO — plays full screen after "Open Invitation" */
  introVideo: {
    src: "/assets/videos/intro.mp4",
    sound: true,
    allowSkip: false,
    skipText: "Skip",
  },

  /* 4. HERO SECTION */
  hero: {
    backgroundVideo: "/assets/videos/hero-background.mp4",
    posterImage: "/assets/images/background.jpg",
    eyebrow:
      "॥ શ્રી આદિનાથાય નમઃ ॥<br>" +
      "॥ શ્રી ગૌતમ સ્વામીને નમઃ ॥<br>" +
      "॥ શ્રી ગણેશાય નમઃ ॥<br>" +
      "॥ કુળદેવી શ્રી અંબે માતાને નમઃ ॥",
    heading: "",
    subheading:
      "શ્રી મીનાક્ષીબેન શાંતિલાલ સંઘવી પરિવાર<br>આપનું હાર્દિક સ્વાગત કરે છે.",
    buttonText: "Scroll",
  },

  /* 5. SCRATCH CARD */
  scratch: {
    backgroundImage: "",
    /* drawn artwork instead of a picture: toran, jaali, mandala, derasar or lights */
    backgroundArt: "toran",
    eyebrow: "॥ મંગલ દિન ॥",
    heading: "Save the Date",
    text: "Scratch the card to reveal our wedding date.",
    revealSmallText: "॥ મંગલ દિન ॥",
    revealBigText: "૨૬ જાન્યુઆરી, ૨૦૨૭",
    revealSubText: "મંગળવાર &nbsp;·&nbsp; સંવત ૨૦૮૩ પોષ વદ - ૫",
    coverLabel: "Scratch Here",
  },

  /* 6. THE COUPLE
     Photos appear above the two name cards; leave the list empty to show the
     name cards alone. Portrait photos look best. */
  meetTheCouple: {
    backgroundImage: "",
    /* drawn artwork instead of a picture: toran, jaali, mandala, derasar or lights */
    backgroundArt: "jaali",
    eyebrow: "",
    heading: "શ્રી જૈન વિવાહ સંસ્કાર",
    text: "ચિ. મનન ના જૈન વિવાહ સંસ્કાર<br>ચિ. રીત્વા સાથે નિરધાર્યા છે.",
    photos: [
      {
        image: "/assets/images/couple/manan-ritva.jpg",
        width: 1066,
        height: 1600,
        name: "Two hearts, one story",
      },
      {
        image: "/assets/images/couple/couple-2.jpg",
        width: 1066,
        height: 1600,
        name: "Hand in hand, always",
      },
      {
        image: "/assets/images/couple/couple-3.jpg",
        width: 853,
        height: 1280,
        name: "Better together ✨",
      },
    ] as Photo[],
    people: [
      {
        side: "દેવગામ (અમરેલી) નિવાસી, હાલ અમદાવાદ",
        familyName: "ચિ. મનન",
        parents:
          "અ.સૌ. અસ્મિતાબેન તથા<br>શ્રી હિરેનભાઈ શાંતિલાલ સંઘવી<br>ના સુપુત્ર",
      },
      {
        side: "ખેડા નિવાસી, હાલ અમદાવાદ",
        familyName: "ચિ. રીત્વા",
        parents:
          "અ.સૌ. જેમીનીબેન તથા<br>શ્રી તેજસકુમાર સુબોધચંદ્ર શેઠ<br>ની સુપુત્રી",
      },
    ] as Family[],
  },

  /* 7. WEDDING CELEBRATIONS
     "colour" is the shade the background washes into as that event scrolls
     into view. Add "image" (and "full") to show artwork on a card's front. */
  celebrations: {
    backgroundImage: "/assets/images/background.jpg",
    eyebrow: "શુભ લગ્નોત્સવ",
    heading: "મંગલ મુહૂર્ત",
    text: "",
    detailsButton: "View Details",
    backButton: "Back",
    cardEyebrow: "હૃદયસભર નિમંત્રણ",
    labels: {
      date: "Date",
      tithi: "Tithi",
      programme: "Programme",
      venue: "Venue",
      dressCode: "Dress Code",
    },
    mapsButton: "Open in Google Maps",
    events: [
      {
        backdrop: "/assets/images/events/carnival.jpg",
        theme: "carnival",
        tagline: "ઉત્સવ-ઉમંગથી ભરપૂર",
        title: "કાર્નિવલ",
        text:
          "શુભ લગ્નોત્સવની ખુશીઓને બમણી કરવા ફુલોના રંગ, સંગીત, નૃત્ય અને " +
          "સ્નેહમિલનની મસ્તી ભરી મહેફીલ",
        date: "રવિવાર<br>તા. ૨૪ જાન્યુઆરી, ૨૦૨૭",
        tithi: "સંવત ૨૦૮૩<br>પોષ વદ - ૨",
        programme: [
          { name: "કાર્નિવલ", time: "સવારે ૯-૩૦ કલાકથી" },
          {
            name: "ભાવતા ભોજન",
            time: "બપોરે ૧૨-૦૦ કલાકે<br>સાંજે ૪-૦૦ થી ૬-૦૦ કલાકે",
          },
        ],
        venue:
          "<b>ગ્રીન ડેઝર્ટ પાર્ટી પ્લોટ</b><br>ઓગણજ - વૈષ્ણોદેવી હાઈવે ઉપર, ઓગણજ, અમદાવાદ",
        mapsLink: "https://share.google/8CBi2zIUtQondA2DK",
        colour: "#B02A78",
      },
      {
        backdrop: "/assets/images/events/shaam.jpg",
        theme: "shaam",
        title: "શામ શાનદાર",
        date: "રવિવાર<br>તા. ૨૪ જાન્યુઆરી, ૨૦૨૭",
        tithi: "સંવત ૨૦૮૩<br>પોષ વદ - ૨",
        programme: [{ name: "શામ શાનદાર", time: "રાત્રે ૮-૦૦ કલાકે" }],
        venue:
          "<b>ગ્રીન ડેઝર્ટ પાર્ટી પ્લોટ</b><br>ઓગણજ - વૈષ્ણોદેવી હાઈવે ઉપર, ઓગણજ, અમદાવાદ",
        mapsLink: "https://share.google/8CBi2zIUtQondA2DK",
        colour: "#1F4D3A",
      },
      {
        backdrop: "/assets/images/events/mandap.jpg",
        theme: "mandap",
        title: "રૂડા માંડવા રોપાશે",
        date: "સોમવાર<br>તા. ૨૫ જાન્યુઆરી, ૨૦૨૭",
        tithi: "સંવત ૨૦૮૩<br>પોષ વદ - ૩",
        programme: [
          {
            name: "રૂડા માંડવા રોપાશે",
            time: "સવારે ૧૦-૦૦ કલાકે",
            place: "અમારા નિવાસ સ્થાને",
          },
          {
            name: "સ્વરૂચિ ભોજન",
            time: "બપોરે ૧૨-૦૦ કલાકે",
            place: "અમારા નિવાસ સ્થાને",
          },
        ],
        venue:
          "એ-૨૦૧, શુકન - ૪, પરિશ્રમ ટાવર સામે,<br>અંકુર ચાર રસ્તા પાસે, નારણપુરા,<br>અમદાવાદ - ૩૮૦૦૧૩",
        mapsLink: "https://share.google/mHJ4WIpWbqQogmDur",
        colour: "#FFC42E",
      },
      {
        backdrop: "/assets/images/events/vivah.jpg",
        theme: "vivah",
        tagline: "॥ મંગલ દિન ॥",
        title: "શ્રી જૈન વિવાહ સંસ્કાર",
        text:
          "આ અવસરે નવદંપતિને “સદાચારમય કર્તવ્યનિષ્ઠ જીવન જીવો” એવા મંગલ આશિષ આપવા " +
          "અને આ અવસરને ઉત્સવમય બનાવવા અમારું હૃદયસભર નિમંત્રણ છે.",
        date: "મંગળવાર<br>તા. ૨૬ જાન્યુઆરી, ૨૦૨૭",
        tithi: "સંવત ૨૦૮૩<br>પોષ વદ - ૫",
        programme: [
          {
            name: "જાન પ્રસ્થાન",
            time: "સવારે ૮-૩૦ કલાકે",
            place: "અમારા નિવાસ સ્થાનેથી",
          },
          { name: "વરતોરણ", time: "સવારે ૧૦-૦૦ કલાકે" },
          { name: "પાણિગ્રહણ સંસ્કાર", time: "બપોરે ૧૨-૩૯ કલાકે" },
          { name: "પ્રીતિભોજન", time: "બપોરે ૧૨-૦૦ કલાકે" },
        ],
        venue:
          "<b>પીહુ બાગ બેન્કવેટ</b><br>ન્યુ સાયન્સ સિટી રોડ, સોલા, અમદાવાદ",
        mapsLink: "https://share.google/Liew9Ho2BmiCZbq0n",
        colour: "#9E1B32",
      },
    ] as WeddingEvent[],
  },

  /* 8. FAMILIES */
  withLove: {
    backgroundImage: "",
    /* drawn artwork instead of a picture: toran, jaali, mandala, derasar or lights */
    backgroundArt: "mandala",
    eyebrow: "Our Family",
    heading: "With Love",
    text: "આપનું આગમન અમારા આનંદમાં અભિવૃદ્ધિ કરશે.",
    families: [
      {
        side: "॥ નિમંત્રક ॥",
        familyName: "શ્રી હિરેનભાઈ શાંતિલાલ સંઘવી",
        parents:
          "શ્રી અનિશાબેન - નિલેશભાઈ શાંતિલાલ સંઘવી<br>" +
          "અ.સૌ. ડ્રીમલ - વૈભવ હિરેનભાઈ સંઘવી<br>" +
          "અ.સૌ. ડૉ. પૂજા - યશ નિલેશભાઈ સંઘવી<br>" +
          "શ્રી મીનાક્ષીબેન શાંતિલાલ સંઘવી પરિવાર",
      },
      {
        familyName: "દર્શનાભિલાષી",
        parents:
          "અ.સૌ. બિંદિયાબેન - કિરીટકુમાર ચીમનલાલ દોશી<br>" +
          "અ.સૌ. મિતિબેન - મલ્કેશકુમાર શાહ<br>" +
          "અ.સૌ. નેહાબેન - ઉમંગકુમાર શાહ<br>" +
          "અ.સૌ. સલોનીબેન - કુશલકુમાર મણિયાર<br>" +
          "અ.સૌ. ચાર્મીબેન - ધ્રુવિનકુમાર સોલંકી",
      },
      {
        familyName: "ટહુકો",
        parents:
          "અવસર છે આનંદનો, પ્રસંગ છે મિલનનો,<br>આપ સૌ આવશો તો રંગ આવશે અમારા ઉત્સવનો,<br><br>" +
          "અમારા કાકુ ના લગ્નમાં જરૂર જરૂરથી આવજો...<br><b>વ્હાલી નાનકડી - મિશ્કા</b><br><br>" +
          "અમારા મામુ ના લગ્નમાં જરૂર જરૂરથી આવજો...<br><b>નમ્યા - જીનય - શાશ્વત - શ્લોકા</b>",
      },
      {
        familyName: "નિવાસ સ્થાન",
        parents:
          "એ-૨૦૧, શુકન - ૪,<br>પરિશ્રમ ટાવર સામે, અંકુર ચાર રસ્તા પાસે,<br>" +
          "નારણપુરા, અમદાવાદ - ૩૮૦૦૧૩<br>" +
          '<a href="tel:+919586580833">મો. ૯૫૮૬૫ ૮૦૮૩૩</a>',
      },
    ] as Family[],
  },

  /* 9. VENUE — paste your Google Maps share link in mapsLink */
  venue: {
    backgroundImage: "",
    /* drawn artwork instead of a picture: toran, jaali, mandala, derasar or lights */
    backgroundArt: "derasar",
    backgroundVideo: "", // optional video instead of the image
    eyebrow: "Venue",
    heading: "અવસરનું આંગણું",
    text: "",
    name: "પીહુ બાગ બેન્કવેટ",
    address: "ન્યુ સાયન્સ સિટી રોડ, સોલા, અમદાવાદ",
    buttonText: "Open in Google Maps",
    mapsLink: "https://share.google/Liew9Ho2BmiCZbq0n",
  },

  /* 9b. SEND BLESSINGS — opens WhatsApp with the guest's message typed out.
     whatsappNumber: country code first, digits only (91 = India).
     Currently the number printed on the invitation card. */
  blessings: {
    enabled: true,
    backgroundImage: "",
    /* drawn artwork instead of a picture: toran, jaali, mandala, derasar or lights */
    backgroundArt: "lights",
    eyebrow: "",
    heading: "Send Your Blessings",
    text: "Write a note for the newlyweds.",
    placeholder: "Type your blessing…",
    buttonText: "Send Blessing",
    whatsappNumber: "919426010165",
    messagePrefix: "Blessings for Manan & Ritva —",
    emptyWarning: "Please write a message first.",
  },

  /* 10. FOOTER */
  footer: {
    backgroundImage: "/assets/images/background.jpg",
    closingLine:
      "શ્રી મીનાક્ષીબેન શાંતિલાલ સંઘવી પરિવાર<br>આપનું હાર્દિક સ્વાગત કરે છે.",
    signOff: "No flowers, no gifts<br>only blessings",
    showLogo: true,
  },

  /* 11. BACKGROUND MUSIC — startAt skips the first seconds, and loops return there */
  music: {
    enabled: true,
    src: "/assets/music/background-music.mp3",
    volume: 0.35,
    startAt: 15,
  },

  /* 12. LOOK & FEEL */
  theme: {
    gold: "#c9a227",
    lightGold: "#e8cf8b",
    deepRose: "#8e1b47",
    rose: "#c2185b",
    cream: "#fdf6ec",
    ink: "#3b1f2b",
    revealSpeed: 1.1, // seconds
  },
};

export type Wedding = typeof wedding;
