import type { NavLink, SocialLink } from "@/types";

export const SITE = {
  name: "Generic Bistro",
  tagline: "Premium Fast Food in Somolu",
  description:
    "Enjoy delicious burgers, fries, shawarma, chicken and more at Generic Bistro in Somolu, Lagos. Dine in, drive through or order online.",
  url: "https://genericbistro.com",
  phone: "0813 221 7255",
  phoneHref: "tel:+2348132217255",
  whatsapp: "https://wa.me/2348132217255",
  orderUrl: "https://chowdeck.com",
  address: {
    street: "8 Bajulaiye Road",
    area: "Somolu",
    city: "Lagos",
    postalCode: "100231",
    country: "Nigeria",
    full: "Generic bistro, 8 bajulaiye road, Somolu, Lagos 100231, Lagos, Nigeria",
  },
  hours: {
    label: "Daily",
    time: "10:00 AM to 10:00 PM",
  },
  services: ["Dine In", "Drive Through", "Delivery", "Chowdeck Ordering"],
  mapQuery:
    "Generic bistro, 8 bajulaiye road, Somolu, Lagos 100231, Lagos, Nigeria",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#location" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: "instagram",
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: "facebook",
  },
  {
    name: "TikTok",
    href: "https://tiktok.com",
    icon: "tiktok",
  },
  {
    name: "WhatsApp",
    href: SITE.whatsapp,
    icon: "whatsapp",
  },
];

export const FOOTER_LINKS: NavLink[] = [
  { label: "Featured Meals", href: "#featured" },
  { label: "Full Menu", href: "#menu" },
  { label: "Why Choose Us", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];
