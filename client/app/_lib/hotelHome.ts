// The hotel home (/hotels/nathia-gali) as the client's Figma "Hotel home" board draws it: opening, A hotel in
// the highlands, Apartments, Time at the hotel, Nathia Gali, Where Serene Heights takes guests, Why book with
// the hotel directly, Own a unit on the same site and Guest questions. Wording matches the group site's page
// (client/global/site/pages/hotels.ts); its `npm run check` compares them.
//
// `href`s starting with "/hotels/…", "/nathiagali/…", "/invest" or "/" are group-site pages: plain <a> links.
// `own` hrefs are this app's own pages: next/link.

export type HomeLink = { label: string; href: string; own?: boolean };

export const hotelHome = {
  title: "Serene Heights Nathia Gali",
  eyebrow: "Nathia Gali, Khyber Pakhtunkhwa",
  intro: "Furnished apartments in the pines at 7,906 ft, with the valley in front and Islamabad two hours behind you.",
  actions: [
    { label: "Request your dates", href: "/hotels/nathia-gali/book" },
    { label: "Book online", href: "/rooms", own: true },
    { label: "See all apartments", href: "/hotels/nathia-gali/accommodation" },
  ] as HomeLink[],

  intro_: {
    heading: "A hotel in the highlands",
    parts: [
      {
        title: "Serene Heights is designed as a winter resort that also works in summer.",
        text: "The building steps down the hillside so that apartments look out over the valley. Windows are double-glazed, floors are heated, and the pool is planned to be heated all year.",
        image: "/images/interiors/window-view.jpg",
        alt: "A guest at the window, looking out over the misty hills",
      },
      {
        title: "You will stay in an apartment rather than a single room:",
        text: "a bedroom, somewhere to sit, a kitchenette, and hotel staff to look after the rest.",
        image: "/images/interiors/living-room-wide.jpg",
        alt: "An apartment living room with sofa and dining area",
      },
      {
        title: "The hotel is still being built.",
        text: "The outside and rooftop pictures here are renders of the design.",
        image: "/images/resort/aerial-snow-resort.jpg",
        alt: "Render of Serene Heights above snow-covered pines",
      },
    ],
    link: { label: "See construction progress", href: "/nathiagali/progress" } as HomeLink,
  },

  apartments: {
    heading: "Apartments with one, two and three bedrooms",
    body: "Every apartment is planned to come fully furnished.",
    cards: [
      {
        t: "One-bedroom apartment",
        d: "A bedroom, a sitting room with kitchenette, a bathroom and a balcony or terrace. Printed areas run from 480 to 993 sq ft.",
        href: "/hotels/nathia-gali/accommodation/one-bedroom",
        image: "/images/interiors/bedroom-arch-window.jpg",
      },
      {
        t: "Two-bedroom apartment",
        d: "Fully furnished, with a second bedroom for family or friends. Ask the team for the layout and area.",
        href: "/hotels/nathia-gali/accommodation/two-bedroom",
        image: "/images/interiors/living-room-sofa.jpg",
      },
      {
        t: "Three-bedroom apartment",
        d: "Fully furnished, with three bedrooms for a larger family or group. Ask the team for the layout and area.",
        href: "/hotels/nathia-gali/accommodation/three-bedroom",
        image: "/images/interiors/guests-lounge.jpg",
      },
    ],
    link: { label: "See all apartments", href: "/hotels/nathia-gali/accommodation" } as HomeLink,
  },

  time: {
    heading: "Time at the hotel",
    items: [
      { t: "Eat on the roof", d: "Breakfast, lunch and dinner are planned at the Coffee, Tea & Company rooftop restaurant.", href: "/hotels/nathia-gali/dining", cta: "Dining", image: "/images/dining/rooftop-dining-glass.jpg", alt: "Render of the glass-walled rooftop restaurant" },
      { t: "Swim above the forest", d: "A heated infinity pool, with sauna, jacuzzi, steam and massage rooms.", href: "/hotels/nathia-gali/experiences", cta: "Experiences", image: "/images/resort/aerial-pool-portrait.jpg", alt: "Aerial render of the rooftop pool above the trees" },
      { t: "Play outdoors", d: "Zipline, climbing, archery and an 18-hole mini golf course in the grounds.", href: "/hotels/nathia-gali/experiences", cta: "Experiences", image: "/images/activities/mini-golf.jpg", alt: "Render of the mini golf course beside the pines" },
      { t: "Walk the Galiyat", d: "Forest paths and summit hikes begin nearby.", href: "/hotels/nathia-gali/things-to-do", cta: "Things to do", image: "/images/activities/winter-trails.jpg", alt: "Aerial render of a snow trail through the trees" },
    ],
  },

  place: {
    heading: "Nathia Gali",
    t: "Cool in summer, white in winter",
    text: "Nathia Gali is a small hill town in the Galiyat, with pine forest, old churches and a busy bazaar. The hotel is on Kala Bagh Air Base Road, 50 m from PAF Airbase Nathia Gali and 5 km from the main bazaar. Islamabad is 80 km away.",
    links: [
      { label: "Getting here", href: "/hotels/nathia-gali/location" },
      { label: "Things to do", href: "/hotels/nathia-gali/things-to-do" },
    ] as HomeLink[],
  },

  destinations: {
    heading: "Where Serene Heights takes guests",
    body: "Nathia Gali is our first hotel destination. Others will be listed on the destinations page when they are ready to take requests.",
    link: { label: "All destinations", href: "/hotels" } as HomeLink,
  },

  direct: {
    heading: "Why book with the hotel directly",
    cards: [
      { t: "You talk to us", d: "Your request goes to the Serene Heights team by form, phone or WhatsApp." },
      { t: "A straight answer", d: "We confirm whether your dates, apartment and rate are available before you commit." },
      { t: "Everything in one message", d: "Ask about the apartment, meals, parking or a family need at the same time." },
    ],
    links: [
      { label: "Request your dates", href: "/hotels/nathia-gali/book" },
      { label: "Book online", href: "/rooms", own: true },
      { label: "WhatsApp us", href: "https://wa.me/923008497999" },
    ] as HomeLink[],
  },

  own: {
    heading: "Own a unit on the same site",
    body: "Some apartments, and 50 sq ft shares of them, are offered for sale. Owners leave the running of the hotel to DM Consortium.",
    link: { label: "See how owning works", href: "/invest" } as HomeLink,
  },

  questions: {
    heading: "Guest questions",
    items: [
      { q: "Is the hotel open?", a: "Not yet. It is under construction and no opening date has been published here." },
      { q: "How far is it from Islamabad?", a: "80 km, about two hours by road in normal conditions. Allow longer on summer weekends and after snow." },
      { q: "Will there be heating?", a: "Yes. The design has central heating, heated floors and backup power." },
      { q: "What does a night cost?", a: "Rates are confirmed when you request your dates." },
    ],
    link: { label: "All guest questions", href: "/hotels/nathia-gali/faq" } as HomeLink,
  },

  // The plan's topic links from this page that the sections above do not already carry.
  seeAlso: [
    { label: "Rates and offers", href: "/hotels/nathia-gali/offers" },
    { label: "Gallery", href: "/hotels/nathia-gali/gallery" },
  ] as HomeLink[],
};
