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
