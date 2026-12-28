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
  /** shown on the card's front and again in its details */
  date?: string;
  /** starting time, on the front */
  time?: string;
  /** the opening words of the details */
  intro?: string;
  /** a row has a name, or only a drawn icon beside its time */
  programme?: { name?: string; icon?: "platter"; iconLabel?: string; time: string }[];
  /** a request shown directly below the programme */
  notice?: { heading: string; text: string };
  /** prayers and verses, below the programme */
  verses?: string[];
  /** shown on the front and in the details */
  venue?: string;
  /** Google Maps link for this function's venue; shows a button on the card's back */
  mapsLink?: string;
  colour?: string;
};

export type Family = {
  side?: string;
  familyName: string;
  parents?: string;
  note?: string;
  /** names in two columns; each pair stays together on a phone */
  pairs?: [string, string][];
  /** who is speaking, and their verse */
  voices?: { speaker: string; verse: string }[];
  /** a centred last line */
  closing?: string;
  /** the card takes the full width */
  wide?: boolean;
};

/* names that must never be split from their honorific at a line end */
const RITVA = '<span class="nb">ચિ.સૌ.કાં. રીત્વા</span>';
const MANAN = '<span class="nb">ચિ. મનન</span>';

/* used by the wedding card AND the venue section */
const PIHU_BAUG = {
  name: "પીહુ બાગ",
  address: "ન્યૂ સાયન્સ સિટી રોડ, સોલા, અમદાવાદ – ૩૮૦૦૬૦",
  mapsLink: "https://share.google/Liew9Ho2BmiCZbq0n",
};

const WEDDING_DATE = "મંગળવાર, ૨૬ જાન્યુઆરી ૨૦૨૭";

const PAGE_TITLE = "ચિ.સૌ.કાં. રીત્વા ♥ ચિ. મનન — શ્રી જૈન વિવાહ સંસ્કાર";

export const wedding = {
  /* 1. THE BASICS */
  couple: {
    brideName: RITVA,
    groomName: MANAN,
    separator: "♥\uFE0E", // \uFE0E keeps the heart gold instead of a red emoji
    hashtag: "#ManનીRit", // set to "" to hide it everywhere
    weddingDate: WEDDING_DATE,
    browserTitle: PAGE_TITLE,
    /* the #ManનીRit logo, background removed. Used on the opening screen and
       in the footer. The full-size PNG is assets/ManniRit-logo-transparent.png */
    logo: "/assets/images/logo/manani-rit-logo.webp",
    logoAlt: "Ritva and Manan — #ManનીRit",
  },

  /* 1b. LINK PREVIEW — what WhatsApp, Instagram, Facebook etc. show when the
     link is shared.
     siteUrl: the confirmed public address of THIS (Sheth family) invitation.
     While it is "", the canonical link, og:url and preview image are left out,
     so no wrong or private address can be shared.
     image: 1200×630, under 300 KB. */
  share: {
    siteUrl: "",
    title: PAGE_TITLE,
    description:
      "અમારી લાડકી રીત્વા અને મનનના શુભ વિવાહ પ્રસંગે શેઠ પરિવારનું આપને ભાવભર્યું આમંત્રણ. " +
      "૨૪ જાન્યુઆરીએ રંગોત્સવ અને ૨૬ જાન્યુઆરીએ શુભ વિવાહ, અમદાવાદ.",
    image: "/assets/images/share/whatsapp-preview.jpg",
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: "Ritva and Manan — #ManનીRit",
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
      "॥ શ્રી આશાપૂરણ પાર્શ્વનાથાય નમઃ ॥<br>" +
      "॥ શ્રી ગણેશાય નમઃ ॥<br>" +
      "॥ શ્રી ચિંતામણિ પાર્શ્વનાથાય નમઃ ॥",
    heading: "",
    subheading:
      "સ્નેહના સંગાથે<br>શેઠ પરિવાર આપનું હાર્દિક સ્વાગત કરે છે.",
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
    revealBigText: WEDDING_DATE,
    revealSubText: "સંવત ૨૦૮૩, પોષ વદ ૫",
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
    text:
      'અમારી લાડકી <span class="nb">ચિ.સૌ.કાં. રીત્વાના</span> જૈન વિવાહ સંસ્કાર<br>' +
      `${MANAN} સાથે નિર્ધાર્યા છે.`,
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
        familyName: RITVA,
        parents:
          "શ્રીમતી જેમીનીબેન તથા<br>શ્રી તેજસકુમાર સુબોધચંદ્ર શેઠની સુપુત્રી",
        note: "ખેડા નિવાસી, હાલ અમદાવાદ",
      },
      {
        familyName: MANAN,
        parents:
          "શ્રીમતી અસ્મિતાબેન તથા<br>શ્રી હિરેનભાઈ શાંતિલાલ સંઘવીના સુપુત્ર",
        note: "દેવગામ (અમરેલી) નિવાસી, હાલ અમદાવાદ",
      },
    ] as Family[],
    /* directly below the two name cards */
    welcome: {
      familyName: "મનન, હવે તમે પણ અમારા…",
      parents:
        "રીત્વાને મળ્યો જીવનસાથી, અમને મળ્યો દીકરો.<br>" +
        "આ ઘરની ખુશીઓમાં હવે તમારું હાસ્ય પણ ભળ્યું.",
    } as Family,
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
    labels: {
      date: "Date",
      programme: "Programme",
      venue: "Venue",
    },
    mapsButton: "Open in Google Maps",
    events: [
      {
        backdrop: "/assets/images/events/carnival.jpg",
        theme: "carnival",
        title: "રીત્વા–મનનનો રંગોત્સવ",
        date: "રવિવાર, ૨૪ જાન્યુઆરી ૨૦૨૭",
        time: "સવારે ૯:૩૦ વાગ્યાથી",
        intro:
          "લગ્નની ભેટમાં અમને તમારો એક આખો રવિવાર આપશો ને?<br>" +
          "સવારે મન મૂકીને નાચવાનું, બપોરે અમને પીઠી ચોળવાની…<br>" +
          "ફૂલોની હોળી પણ રમવાની, એટલે તૈયાર થઈને આવજો હોં!<br>" +
          "સાંજે રાગ અને રાસમાં સાથે મળીને ‘Once More!’ની બૂમો પાડવાની!",
        programme: [
          { name: "નૃત્ય અને ઉજવણી", time: "સવારે ૯:૩૦ વાગ્યાથી" },
          { name: "સ્નેહભોજન", time: "બપોરે ૧૨:૦૦ વાગ્યે" },
          { name: "પીઠી", time: "બપોરે" },
          { icon: "platter", iconLabel: "Serving platter", time: "સાંજે ૪:૦૦થી ૬:૦૦ વાગ્યા સુધી" },
          { name: "રાગ અને રાસ", time: "સાંજે" },
        ],
        venue: "The Green Desert Garden Restaurant<br>ઓગણજ, અમદાવાદ",
        mapsLink: "https://share.google/8CBi2zIUtQondA2DK",
        colour: "#B02A78",
      },
      {
        backdrop: "/assets/images/events/vivah.jpg",
        theme: "vivah",
        title: "શ્રી જૈન વિવાહ સંસ્કાર",
        date: WEDDING_DATE,
        time: "સવારે ૧૦:૦૦ વાગ્યે",
        intro: "વિધિમાં જોડાશે હાથ, જીવનભર રહેશે સાથ.",
        programme: [
          { name: "જાનનું આગમન", time: "સવારે ૧૦:૦૦ વાગ્યે" },
          { name: "હસ્તમેળાપ", time: "બપોરે ૧૨:૩૯ વાગ્યે" },
          { name: "વિદાય", time: "બપોરે ૩:૩૦ વાગ્યે" },
        ],
        notice: {
          heading: "સવિનય વિનંતી",
          text: "અંતરાયની અવસ્થામાં બહેનો જૈન ધાર્મિક વિધિમાં પ્રત્યક્ષ ભાગ લેવાનું ટાળે.",
        },
        verses: [
          "મંગલં ભગવાન્ વીરો, મંગલં ગૌતમપ્રભુઃ ।<br>" +
            "મંગલં સ્થૂલિભદ્રાદ્યાઃ, જૈનધર્મોઽસ્તુ મંગલમ્ ॥",
          "જિનશાસનની પાવન છાંયે યોજાનારા આ શુભ વિવાહમાં<br>" +
            "નવદંપતીને આશીર્વાદ આપવા પધારજો.",
          "કંકુના અક્ષરે લખાય બે હૈયાંની પ્રીત,<br>" +
            "મંગલ સ્વરોમાં ગુંજે જીવનભરના સંગાથનું ગીત,<br>" +
            "જિનવાણીના અજવાળે શરૂ થાય સહજીવનની રાહ.<br>" +
            "સ્નેહને મળે સંસ્કાર, અને સાથને ધર્મનો આધાર…<br>" +
            "એ જૈન વિવાહ.",
        ],
        venue: `${PIHU_BAUG.name}, ${PIHU_BAUG.address}`,
        mapsLink: PIHU_BAUG.mapsLink,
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
        familyName: "તેજસકુમાર સુબોધચંદ્ર શેઠ",
        wide: true,
      },
      {
        familyName: "સ્નેહાધીન",
        pairs: [
          ["તેજસકુમાર સુબોધચંદ્ર શેઠ", "કુમારપાલ સુબોધચંદ્ર શેઠ"],
          ["જેમીની તેજસકુમાર શેઠ", "આરતી કુમારપાલ શેઠ"],
          ["બિશ્વા પ્રેયસ દેસાઈ", "દિશા મંદીપ શાહ"],
          ["જીનાંશ તેજસકુમાર શેઠ", "વૈશલ કુમારપાલ શેઠ"],
          ["હિરાલી જીનાંશ શેઠ", "આકાંક્ષા વૈશલ શેઠ"],
        ],
        closing: "તથા સમસ્ત શેઠ પરિવાર",
        wide: true,
      },
      {
        familyName: "નાનકડા દિલનો ટહુકો",
        voices: [
          {
            speaker: "હિરાંશી અને અવિકા કહે…",
            verse:
              "ફિયાના લગ્નમાં પહેરીશું અમે ચણિયાચોળી,<br>" +
              "મનન ફુઆ, તમને આવકારે અમારી ટોળી.<br>" +
              "ફિયાને મળવા આવીએ ત્યારે સમય અમારો રાખજો,<br>" +
              "અમારી નાની નાની વાતો હસતાં હસતાં સાંભળજો.",
          },
          {
            speaker: "પ્રિશા, વીર, શનવ અને સંભવ કહે…",
            verse:
              "માસીના લગ્ને નાચવાની કરી લીધી છે તૈયારી,<br>" +
              "મનન માસા, તમારી સાથે પણ પાકી છે યારી.<br>" +
              "માસીને મળવા આવીએ તો રમવા સાથે બેસજો,<br>" +
              "અમારી મસ્તીમાં ભળીને તમે પણ બાળક બનજો.",
          },
        ],
        closing: "અમારી ફિયા અને માસીના લગ્ને પધારજો સહપરિવાર.",
        wide: true,
      },
      {
        familyName: "દીકરીના નવા સંસાર માટે",
        parents:
          "નાનાં પગલાંથી ઘર ગજાવતી અમારી રીત્વા,<br>" +
          "હવે પોતાના ઘરમાં ખુશીઓ સજાવશે.<br>" +
          "વિદાયે હાથ છૂટશે, લાગણીનો સાથ નહીં,<br>" +
          "આ ઘર એની રાહ હંમેશા જોશે.",
        closing: "જેમીની તેજસકુમાર શેઠ અને આરતી કુમારપાલ શેઠ",
        wide: true,
      },
      {
        familyName: "નિવાસસ્થાન",
        parents:
          "સાબરમતી, અમદાવાદ – ૩૮૦૦૦૫<br>" +
          '<a href="tel:+919428101484">મો. ૯૪૨૮૧ ૦૧૪૮૪</a>',
        wide: true,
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
    name: PIHU_BAUG.name,
    address: PIHU_BAUG.address,
    buttonText: "Open in Google Maps",
    mapsLink: PIHU_BAUG.mapsLink,
  },

  /* 9b. SEND BLESSINGS — opens WhatsApp with the guest's message typed out.
     whatsappNumber: country code first, digits only (91 = India).
     It is empty until the family confirms who receives the messages; while it
     is empty the form is shown and checked, but nothing is sent anywhere.
     (The residence number is for calls only — don't reuse it here.) */
  blessings: {
    enabled: true,
    backgroundImage: "",
    /* drawn artwork instead of a picture: toran, jaali, mandala, derasar or lights */
    backgroundArt: "lights",
    eyebrow: "",
    heading: "Send Your Blessings",
    text: "Write a note for Ritva and Manan.",
    placeholder: "Type your blessing…",
    buttonText: "Send Blessing",
    whatsappNumber: "",
    messagePrefix: "Blessings for Ritva & Manan —",
    maxLength: 900,
    emptyWarning: "Please write a message first.",
    tooLongWarning: "Please keep your message within 900 characters.",
    /* shown instead of sending while whatsappNumber is empty */
    unavailableNotice: "Sending is not available yet.",
  },

  /* 10. FOOTER */
  footer: {
    backgroundImage: "/assets/images/background.jpg",
    closingLine: "શેઠ પરિવાર આપનું હાર્દિક સ્વાગત કરે છે.",
    signOff: "No cards, no gifts, only blessings.",
    showLogo: true,
  },

  /* 11. BACKGROUND MUSIC — startAt skips the first seconds, and loops return there */
  music: {
    enabled: true,
    src: "/assets/music/ullam-paadum.mp3",
    volume: 0.35,
    startAt: 0, // short clip: play all of it, then repeat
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
