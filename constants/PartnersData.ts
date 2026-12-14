export interface PartnerItem {
  id: string;
  name: string;
  logo: string;
  alt: string;
  width: number;
  height: number;
}

export interface PartnerCategory {
  id: string;
  title: string;
  accentColor: string;
  partners: PartnerItem[];
}

export const partnersPageContent = {
  badge: "Our Collaborators",
  headingPrefix: "Partners in the",
  headingHighlight: "Journey",
  description:
    "Behind every edition of Jigisha are partners who believed in our vision and helped us turn ideas into experiences. We celebrate every organisation that has been a part of our journey and contributed to the legacy we continue to build.",
  introLabel: "A look back at our partners",
  inquiries: {
    heading: "Partnership Inquiries",
    description:
      "Interested in joining our network? We are always looking for visionary organizations to collaborate with.",
    email: "contact@pragya.club",
    ctaLabel: "Contact Our Team",
    ctaHref: "/contact",
  },
} as const;

export const partnerCategories: PartnerCategory[] = [
  {
    id: "brand-industry",
    title: "Brand & Industry Partners",
    accentColor: "#513081",
    partners: [
      {
        id: "boat",
        name: "boAt",
        logo: "/images/partners/boat.webp",
        alt: "boAt logo",
        width: 676,
        height: 281,
      },
      {
        id: "algorand",
        name: "Algorand",
        logo: "/images/partners/algorand.webp",
        alt: "Algorand logo",
        width: 321,
        height: 94,
      },
      {
        id: "hoichoi-tech",
        name: "hoichoi.tech",
        logo: "/images/partners/hoichoi.webp",
        alt: "hoichoi.tech logo",
        width: 294,
        height: 65,
      },
      {
        id: "rapido",
        name: "Rapido",
        logo: "/images/partners/rapido.webp",
        alt: "Rapido logo",
        width: 125,
        height: 78,
      },
      {
        id: "quadcober-sports",
        name: "Quadcober Sports",
        logo: "/images/partners/quadcober-sports.webp",
        alt: "Quadcober Sports logo",
        width: 283,
        height: 81,
      },
    ],
  },
  {
    id: "media-lifestyle",
    title: "Media, Food & Lifestyle Partners",
    accentColor: "#F4D21F",
    partners: [
      {
        id: "friends-fm",
        name: "91.9 Friends FM",
        logo: "/images/partners/friends-fm.webp",
        alt: "91.9 Friends FM logo",
        width: 352,
        height: 160,
      },
      {
        id: "edugraph",
        name: "The Telegraph Edugraph",
        logo: "/images/partners/edugraph.webp",
        alt: "The Telegraph Edugraph logo",
        width: 361,
        height: 110,
      },
      {
        id: "hanglaatherium",
        name: "Hanglaatherium",
        logo: "/images/partners/hanglaatherium.webp",
        alt: "Hanglaatherium logo",
        width: 332,
        height: 55,
      },
      {
        id: "feluda",
        name: "Feluda 2 in 1",
        logo: "/images/partners/feluda.webp",
        alt: "Feluda 2 in 1 logo",
        width: 228,
        height: 141,
      },
    ],
  },
  {
    id: "institutional-community",
    title: "Institutional, Cultural & Community Partners",
    accentColor: "#252525",
    partners: [
      {
        id: "iic",
        name: "Institution's Innovation Council",
        logo: "/images/partners/iic.webp",
        alt: "Institution's Innovation Council logo",
        width: 422,
        height: 188,
      },
      {
        id: "acm",
        name: "ACM",
        logo: "/images/partners/acm.webp",
        alt: "ACM logo",
        width: 101,
        height: 105,
      },
      {
        id: "kolkata-book-fair",
        name: "International Kolkata Book Fair",
        logo: "/images/partners/kolkata-book-fair.webp",
        alt: "International Kolkata Book Fair logo",
        width: 286,
        height: 359,
      },
      {
        id: "uttaran",
        name: "Uttaran",
        logo: "/images/partners/uttaran.webp",
        alt: "Uttaran logo",
        width: 314,
        height: 310,
      },
    ],
  },
];
