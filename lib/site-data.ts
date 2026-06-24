import { BookOpen, CalendarDays, Clock3, HandHeart, HeartHandshake, Home, Soup, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "History", href: "/history" },
  { label: "Daily Schedule", href: "/daily-schedule" },
  { label: "Services & Booking", href: "/services-booking" },
  { label: "Media", href: "/media" },
  { label: "Contact", href: "/contact" }
];

// Canonical label + short blurb for every page. Used by breadcrumbs,
// the "Explore more" cross-link web, and the pre-footer CTA so the whole
// site shares one source of truth for its internal-linking structure.
export const pageBlurbs: Record<string, { label: string; blurb: string }> = {
  "/": {
    label: "Home",
    blurb: "Daily Hukamnama, today's schedule, and quick seva actions."
  },
  "/history": {
    label: "History & About",
    blurb: "The sacred story of Charan Kanwal and the devotion of Sheikh Darvesh."
  },
  "/daily-schedule": {
    label: "Daily Schedule",
    blurb: "Maryada timings, Hukamnama, and langar information for visitors."
  },
  "/services-booking": {
    label: "Services & Booking",
    blurb: "Request Anand Karaj, Akhand Path, Kirtan Darbar, or langar sewa online."
  },
  "/media": {
    label: "Media & Gallery",
    blurb: "Live diwans, photo albums, and downloadable Gurbani resources."
  },
  "/donate": {
    label: "Donate · Dasvandh",
    blurb: "Support langar, historic maintenance, and community programs."
  },
  "/contact": {
    label: "Contact & Visit",
    blurb: "Directions, visitor guidelines, parking, transit, and inquiries."
  }
};

// The internal-link graph. Each page points to several related pages so
// every page is reachable from many others (a dense "multi-backlink"
// structure that helps both visitors and search engines).
export const relatedMap: Record<string, string[]> = {
  "/": ["/history", "/daily-schedule", "/services-booking", "/donate"],
  "/history": ["/daily-schedule", "/services-booking", "/media", "/contact"],
  "/daily-schedule": ["/history", "/services-booking", "/media", "/contact"],
  "/services-booking": ["/daily-schedule", "/donate", "/contact", "/history"],
  "/media": ["/history", "/daily-schedule", "/services-booking", "/contact"],
  "/donate": ["/services-booking", "/history", "/daily-schedule", "/contact"],
  "/contact": ["/daily-schedule", "/services-booking", "/history", "/donate"]
};

export const schedule = [
  ["04:00 AM", "ਅੰਮ੍ਰਿਤ ਵੇਲਾ", "Amrit Vela"],
  ["05:00 AM", "ਆਸਾ ਦੀ ਵਾਰ", "Asa Di Vaar"],
  ["06:00 AM", "ਸੁਖਮਨੀ ਸਾਹਿਬ ਪਾਠ", "Sukhmani Sahib Path"],
  ["08:00 AM", "ਗੁਰਬਾਣੀ ਕੀਰਤਨ", "Kirtan Diwan"],
  ["12:00 PM", "ਦੁਪਹਿਰ ਦਾ ਦੀਵਾਨ", "Afternoon Diwan"],
  ["06:00 PM", "ਰਹਿਰਾਸ ਸਾਹਿਬ", "Rehras Sahib"],
  ["08:00 PM", "ਸੁਖਾਸਨ ਸਾਹਿਬ", "Sukhasan Sahib"]
];

export const events = [
  {
    day: "25",
    month: "MAY",
    title: "Gurpurab Sri Guru Hargobind Sahib Ji",
    detail: "Kirtan Diwan and community langar"
  },
  {
    day: "07",
    month: "JUN",
    title: "Akhand Path Sahib",
    detail: "Arambh and Bhog program"
  },
  {
    day: "15",
    month: "JUN",
    title: "Shaheedi Samagam",
    detail: "Kirtan, Katha, and youth participation"
  }
];

export const funds: Array<[label: string, amount: string, icon: LucideIcon]> = [
  ["Langar Sewa", "30%", HandHeart],
  ["Gurdwara Maintenance", "25%", Home],
  ["Education & Youth", "20%", BookOpen],
  ["Community Sewa", "15%", Users],
  ["Other Initiatives", "10%", HeartHandshake]
];

export const bookingTypes = [
  "Anand Karaj",
  "Akhand Path",
  "Sehaj Path",
  "Sukhmani Sahib Path",
  "Langar Sewa",
  "Kirtan Diwan",
  "Community Hall"
];

export const quickActions = [
  {
    title: "Book a Path / Event",
    body: "Request Akhand Path, Kirtan or other sewa",
    icon: CalendarDays,
    href: "/services-booking"
  },
  {
    title: "Contribute Dasvandh",
    body: "Support langar, maintenance and education",
    icon: HandHeart,
    href: "/donate"
  },
  {
    title: "Langar Sewa",
    body: "Sponsor or volunteer for community kitchen seva",
    icon: Soup,
    href: "/services-booking#langar-sewa"
  }
];

export const maryadaRows = [
  ["Prakash & Hukamnama", "04:30 AM", "Parkash of Sri Guru Granth Sahib Ji and morning Hukamnama"],
  ["Morning Nitnem & Kirtan", "05:00 AM", "Nitnem, Asa Di Vaar, and morning kirtan"],
  ["Afternoon Katha", "12:00 PM", "Katha, ardaas, and sangat updates"],
  ["Evening Rehras Sahib & Kirtan", "06:00 PM", "Rehras Sahib followed by evening kirtan"],
  ["Sukhasan", "08:00 PM", "Sukhasan Sahib and closing ardaas"]
];

export const visitorGuidelines = [
  "Cover your head before entering the Darbar Sahib.",
  "Remove shoes and wash hands before going inside.",
  "Dress modestly and keep phones silent during Gurbani.",
  "Everyone is welcome to sit in pangat and share langar."
];
