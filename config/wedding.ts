/* ============================================================================
   WEDDING WEBSITE — CONTENT FILE
   ============================================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.

   Every word, photo, video, the music, the colours and the map link are set
   here. Media paths point inside the /public folder, so
   "/assets/images/background.jpg" is the file  public/assets/images/background.jpg

   • To add a line break inside any text, type:  <br>
   • Gujarati text goes inside  <span class="gu">…</span>  so it gets the
     Gujarati typeface.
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
  title: string;
  /** the event's name in Gujarati, shown on the lettered card */
  gu?: string;
  text?: string;
  date?: string;
  /** Vikram Samvat tithi */
  tithi?: string;
  time?: string;
  venue?: string;
  dressCode?: string;
  colour?: string;
};

export type Family = {
  side?: string;
  familyName: string;
  parents?: string;
  note?: string;
};

const GU = (s: string) => `<span class="gu">${s}</span>`;

export const wedding = {
  /* 1. THE BASICS */
  couple: {
    groomName: "Manan",
    brideName: "Ritva",
    separator: "&",
    hashtag: `#Man${GU("ની")}Rit`, // set to "" to hide it everywhere
    weddingDate: "Tuesday, 26 January 2027",
    browserTitle: "Manan & Ritva — Shri Jain Vivah Sanskar",
  },

  /* 2. OPENING SCREEN */
  opening: {
    backgroundImage: "/assets/images/background.jpg",
    eyebrow: "You Are Invited",
    subLine: `${GU("॥ શ્રી જૈન વિવાહ સંસ્કાર ॥")}<br>to the Jain wedding celebration of`,
    // Kept empty so the scratch card's date stays a surprise.
    dateLine: "",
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
    eyebrow: GU(
      "॥ શ્રી ગણેશાય નમઃ ॥ &nbsp; ॥ શ્રી ગૌતમ સ્વામીને નમઃ ॥<br>" +
        "॥ શ્રી આદિનાથાય નમઃ ॥ &nbsp; ॥ કુળદેવી શ્રી અંબે માતાને નમઃ ॥"
    ),
    heading: "",
    subheading: "With the blessings of our elders, we invite you to the Jain Vivah Sanskar of",
    buttonText: "Scroll",
  },

  /* 5. SCRATCH CARD */
  scratch: {
    backgroundImage: "/assets/images/background.jpg",
    heading: "A special surprise awaits you.",
    text: "Scratch the card to reveal our wedding date.",
    revealSmallText: "Save the Date",
    revealBigText: "26 January 2027",
    revealSubText: "Tuesday  ·  Pihu Baug Banquet, Ahmedabad",
    coverLabel: "Scratch Here",
  },

  /* 6. MEET THE COUPLE
     Add photos to show picture cards; while the list is empty the section
     shows the two name cards below instead. Portrait photos look best, e.g.
     { image: "/assets/images/couple/manan.jpg", name: "Manan", caption: "The Groom" } */
  meetTheCouple: {
    backgroundImage: "/assets/images/background.jpg",
    heading: "Meet the Couple",
    text: "Two families, one celebration — Chi. Manan weds Chi. Ritva.",
    photos: [] as Photo[],
    people: [
      {
        side: "The Groom",
        familyName: `Chi. Manan<br>${GU("ચિ. મનન")}`,
        parents: "Son of A.Sau. Asmitaben &amp; Shri Hirenbhai Shantilal Sanghvi",
        note: "Native of Devgam (Amreli), now Ahmedabad",
      },
      {
        side: "The Bride",
        familyName: `Chi. Ritva<br>${GU("ચિ. રીત્વા")}`,
        parents: "Daughter of A.Sau. Jeminiben &amp; Shri Tejaskumar Subodhchandra Sheth",
        note: "Native of Kheda, now Ahmedabad",
      },
    ] as Family[],
  },

  /* 7. WEDDING CELEBRATIONS
     "colour" is the shade the background washes into as that event scrolls
     into view. Add "image" (and "full") to show artwork on a card's front. */
  celebrations: {
    backgroundImage: "/assets/images/background.jpg",
    heading: "Mangal Muhurat",
    text: `${GU("મંગલ મુહૂર્ત")}<br>Three days of joy, colour and blessings — we would love you beside us for every one of them.`,
    detailsButton: "View {event} Details",
    backButton: "Back to the Invitation",
    events: [
      {
        title: "Carnival",
        gu: "ઉત્સવ-ઉમંગથી ભરપૂર કાર્નિવલ",
        text: "To double the joy of the wedding — a day of flowers, colour, music, dance and togetherness.",
        date: "Sunday, 24 January 2027",
        tithi: "Samvat 2083,<br>Posh Vad 2",
        time: "Carnival from 9:30 AM<br>Bhavta Bhojan · 12:00 PM &amp; 5:00 PM",
        venue: "Green Desert Party Plot<br>Ognaj–Vaishnodevi Highway, Ognaj, Ahmedabad",
        colour: "#B02A78",
      },
      {
        title: "Mandva Muhurat",
        gu: "રૂડા માંડવા રોપાશે",
        text: "The auspicious mandap is raised at our home, followed by lunch together.",
        date: "Monday, 25 January 2027",
        tithi: "Samvat 2083,<br>Posh Vad 3",
        time: "Mandva Ropan · 10:00 AM<br>Swaruchi Bhojan · 12:00 PM",
        venue: "At our residence<br>A-201, Shukan-4, Opp. Parishram Tower, Near Ankur Char Rasta, Naranpura, Ahmedabad – 380013",
        colour: "#FFC42E",
      },
      {
        title: "Jain Vivah Sanskar",
        gu: "શ્રી જૈન વિવાહ સંસ્કાર",
        text: `Bless the newlyweds to live a life of virtue and devotion to duty.<br>${GU("“સદાચારમય કર્તવ્યનિષ્ઠ જીવન જીવો”")}`,
        date: "Tuesday, 26 January 2027",
        tithi: "Samvat 2083,<br>Posh Vad 5",
        time:
          "Jaan Prasthan, from our residence · 8:30 AM<br>Var Toran · 10:00 AM<br>" +
          "Pritibhojan · 12:00 PM<br>Panigrahan Sanskar · 12:39 PM",
        venue: "Pihu Baug Banquet<br>New Science City Road, Sola, Ahmedabad",
        colour: "#9E1B32",
      },
    ] as WeddingEvent[],
  },

  /* 8. WITH LOVE (families) */
  withLove: {
    backgroundImage: "/assets/images/background.jpg",
    heading: "With Love",
    text:
      "We warmly invite you to bless the newlyweds and make this occasion a celebration. " +
      "Your presence will add to our joy.<br>" +
      GU("આ અવસરને ઉત્સવમય બનાવવા અમારું હૃદયસભર નિમંત્રણ છે.<br>આપનું આગમન અમારા આનંદમાં અભિવૃદ્ધિ કરશે."),
    families: [
      {
        side: `Nimantrak · ${GU("નિમંત્રક")}`,
        familyName: "The Sanghvi Family",
        parents:
          "Shri Hirenbhai Shantilal Sanghvi<br>" +
          "Shri Anishaben – Nileshbhai Shantilal Sanghvi<br>" +
          "Dreemal – Vaibhav Hirenbhai Sanghvi<br>" +
          "Pooja – Yash Nileshbhai Sanghvi<br>" +
          "Shri Meenakshiben Shantilal Sanghvi Parivar",
      },
      {
        side: `Darshanabhilashi · ${GU("દર્શનાભિલાષી")}`,
        familyName: "Eager to Welcome You",
        parents:
          "Shri Bindiyaben – Kiritkumar Chimanlal Doshi<br>" +
          "Shri Mitiben – Malkeshkumar Shah<br>" +
          "Shri Nehaben – Umangkumar Shah<br>" +
          "Shri Saloniben – Kushalkumar Maniyar<br>" +
          "Shri Charmiben – Dhruvinkumar Solanki",
      },
      {
        side: `A Little Call · ${GU("ટહુકો")}`,
        familyName: "From the Little Ones",
        parents:
          "“Do come to our Kaku’s wedding!” — darling little <b>Mishka</b><br>" +
          "“Do come to our Mamu’s wedding!” — <b>Namya, Jinay, Shashwat &amp; Shloka</b>",
        note: GU("અવસર છે આનંદનો, પ્રસંગ છે મિલનનો,<br>આપ સૌ આવશો તો રંગ આવશે અમારા ઉત્સવનો"),
      },
      {
        side: `Our Residence · ${GU("નિવાસ સ્થાન")}`,
        familyName: "Shri Hirenbhai Shantilal Sanghvi",
        parents:
          "A-201, Shukan-4, Opp. Parishram Tower,<br>" +
          "Near Ankur Char Rasta, Naranpura,<br>Ahmedabad – 380013",
        note: "Mo. 95865 80833",
      },
    ] as Family[],
  },

  /* 9. VENUE — paste your Google Maps share link in mapsLink */
  venue: {
    backgroundImage: "/assets/images/background.jpg",
    backgroundVideo: "", // optional video instead of the image
    heading: "Venue",
    text: "The wedding ceremony and Pritibhojan, Tuesday 26 January 2027.",
    name: "Pihu Baug Banquet",
    address: "New Science City Road, Sola,<br>Ahmedabad, Gujarat",
    buttonText: "Open in Google Maps",
    mapsLink: "https://www.google.com/maps/search/?api=1&query=Pihu+Baug+Banquet+Science+City+Road+Sola+Ahmedabad",
  },

  /* 9b. SEND BLESSINGS — opens WhatsApp with the guest's message typed out.
     whatsappNumber: country code first, digits only (91 = India).
     Currently the number printed on the invitation card. */
  blessings: {
    enabled: true,
    backgroundImage: "/assets/images/background.jpg",
    heading: "Send Your Blessings",
    text: "Write us a note — your wishes mean the world to us.",
    placeholder: "Type your blessing for Manan & Ritva…",
    buttonText: "Send Blessing",
    whatsappNumber: "919586580833",
    messagePrefix: "Blessings for Manan & Ritva —",
    emptyWarning: "Please write a message first.",
  },

  /* 10. FOOTER */
  footer: {
    backgroundImage: "/assets/images/background.jpg",
    closingLine: `We look forward to celebrating with you.<br>${GU(
      "શ્રી મીનાક્ષીબેન શાંતિલાલ સંઘવી પરિવાર<br>આપનું હાર્દિક સ્વાગત કરે છે."
    )}`,
    signOff: "With love — Shri Meenakshiben Shantilal Sanghvi Parivar",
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
