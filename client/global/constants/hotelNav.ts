// The client's hotel header and footer (Figma "Site Plan v1", Navigation boards), mirrored from the Serene
// Heights Group site (client/global/site/menus.ts). This app is served there as the hotel home
// (/hotels/nathia-gali), so its menu and footer carry the same links. The group site's `npm run check`
// compares the two when both repos sit side by side.
//
// Every href is a path on the group domain: render them as plain <a>, because next/link would add this
// app's base path in front.

export type HotelLink = { label: string; href: string };
export type HotelMenuItem = HotelLink & { items?: HotelLink[] };

const link = (label: string, href: string): HotelLink => ({ label, href });

export const hotelMenu: HotelMenuItem[] = [
  { label: "Destinations", href: "/hotels", items: [link("Nathia Gali", "/hotels/nathia-gali")] },
  {
    label: "Accommodation",
    href: "/hotels/nathia-gali/accommodation",
    items: [
      link("One-bedroom apartment", "/hotels/nathia-gali/accommodation/one-bedroom"),
      link("Two-bedroom apartment", "/hotels/nathia-gali/accommodation/two-bedroom"),
      link("Three-bedroom apartment", "/hotels/nathia-gali/accommodation/three-bedroom"),
    ],
  },
  { label: "Dining", href: "/hotels/nathia-gali/dining" },
  {
    label: "Experiences",
    href: "/hotels/nathia-gali/experiences",
    items: [
      link("Things to do in Nathia Gali", "/hotels/nathia-gali/things-to-do"),
      link("Location and getting here", "/hotels/nathia-gali/location"),
      link("Gallery", "/hotels/nathia-gali/gallery"),
    ],
  },
  { label: "Offers", href: "/hotels/nathia-gali/offers" },
];

export const hotelHeader = {
  home: "/hotels/nathia-gali",
  cross: link("Own with us", "/invest"),
  cta: link("Reservations", "/hotels/nathia-gali/book"),
};

export const hotelFooter = {
  columns: [
    {
      title: "Stay",
      links: [
        link("Accommodation", "/hotels/nathia-gali/accommodation"),
        link("Dining", "/hotels/nathia-gali/dining"),
        link("Experiences", "/hotels/nathia-gali/experiences"),
        link("Offers", "/hotels/nathia-gali/offers"),
        link("Gallery", "/hotels/nathia-gali/gallery"),
      ],
    },
    {
      title: "Plan",
      links: [
        link("Location and getting here", "/hotels/nathia-gali/location"),
        link("Things to do in Nathia Gali", "/hotels/nathia-gali/things-to-do"),
        link("Guest questions", "/hotels/nathia-gali/faq"),
        link("Policies", "/hotels/nathia-gali/policies"),
        link("Contact the hotel", "/hotels/nathia-gali/contact"),
        link("Reservations", "/hotels/nathia-gali/book"),
      ],
    },
    {
      title: "Serene Heights",
      links: [
        link("The group", "/"),
        link("Own with us", "/invest"),
        link("Documents and approvals", "/documents"),
        link("Insights", "/insights"),
        link("Site map", "/sitemap"),
      ],
    },
  ],
  legal: [
    link("Privacy policy", "/privacy-policy"),
    link("Terms of use", "/terms"),
    link("Cookies and consent", "/cookies"),
    link("Policies", "/hotels/nathia-gali/policies"),
  ],
};
