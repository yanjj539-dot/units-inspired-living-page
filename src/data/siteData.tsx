import {
  AirVent,
  Bath,
  BedDouble,
  Coffee,
  Dumbbell,
  Headphones,
  Home,
  KeyRound,
  MapPin,
  ShieldCheck,
  Sparkles,
  Utensils,
  UsersRound,
  Wifi,
  Zap,
} from "lucide-react";
import type { ComponentType } from "react";

export type IconComponent = ComponentType<{ className?: string; strokeWidth?: number }>;

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const navItems = ["Locations", "Living", "Units", "Community", "Contact"];

export const images = {
  hero: asset("assets/hero.jpg"),
  heroSide: asset("assets/hero-side.jpg"),
  athens: asset("assets/athens.jpg"),
  thessaloniki: asset("assets/thessaloniki.jpg"),
  patras: asset("assets/patras.jpg"),
  lounge: asset("assets/lounge.jpg"),
  security: asset("assets/security.jpg"),
  support: asset("assets/support.jpg"),
  studio: asset("assets/studio.jpg"),
  shared: asset("assets/shared.jpg"),
  premium: asset("assets/premium.jpg"),
  community: asset("assets/community.jpg"),
};

export const locations = [
  {
    city: "Athens Central",
    status: "Now open",
    copy: "Ten minutes from metro lines, study hubs, late coffee, and weekend galleries.",
    color: "bg-brand-blue text-white",
    image: images.athens,
  },
  {
    city: "Thessaloniki North",
    status: "Summer release",
    copy: "A compact home base for campus life, music nights, and waterfront mornings.",
    color: "bg-brand-yellow text-brand-black",
    image: images.thessaloniki,
  },
  {
    city: "Patras Creative",
    status: "Coming next",
    copy: "Shared living for makers, exchange students, and remote-work energy.",
    color: "bg-brand-green text-white",
    image: images.patras,
  },
];

export const livingModules = [
  {
    label: "Social unit",
    title: "Community living spaces",
    copy: "Kitchen tables, flexible lounges, project corners, and sunny courtyards built for spontaneous plans.",
    image: images.lounge,
    accent: "bg-brand-yellow text-brand-black",
  },
  {
    label: "Care unit",
    title: "Security that feels calm",
    copy: "Smart entry, resident-only areas, and subtle on-site support keep everyday movement simple.",
    image: images.security,
    accent: "bg-brand-green text-white",
  },
  {
    label: "Support unit",
    title: "Help when life gets busy",
    copy: "Maintenance, resident teams, and digital support give you more time for study, rest, and friends.",
    image: images.support,
    accent: "bg-brand-purple text-white",
  },
];

export const features: Array<{ title: string; copy: string; icon: IconComponent }> = [
  { title: "Fully furnished", copy: "Move in with the essentials already in place.", icon: BedDouble },
  { title: "Private kitchen", copy: "Cook your own rhythm without shared chaos.", icon: Utensils },
  { title: "Private bathroom", copy: "Your own clean, bright daily reset zone.", icon: Bath },
  { title: "Air conditioning", copy: "Fresh rooms through long summers and study nights.", icon: AirVent },
  { title: "Super-fast WiFi", copy: "Stream, submit, call, and game without drama.", icon: Wifi },
  { title: "Gym access", copy: "Short workouts before class or after midnight.", icon: Dumbbell },
  { title: "Smart security", copy: "Controlled access and clear resident paths.", icon: ShieldCheck },
  { title: "Resident support", copy: "A team for questions, fixes, and local tips.", icon: Headphones },
];

export const units = [
  {
    name: "Studio",
    size: "22-28 m2",
    image: images.studio,
    color: "bg-white",
    points: ["Private kitchenette", "Study desk", "All bills included"],
  },
  {
    name: "Shared Apartment",
    size: "38-52 m2",
    image: images.shared,
    color: "bg-brand-yellow",
    points: ["Private bedroom", "Shared lounge", "Weekly common clean"],
  },
  {
    name: "Premium Room",
    size: "30-36 m2",
    image: images.premium,
    color: "bg-brand-blue text-white",
    points: ["Extra storage", "City view", "Quiet upper floors"],
  },
];

export const values: Array<{ title: string; copy: string; icon: IconComponent; color: string }> = [
  {
    title: "For People",
    copy: "Rooms and shared areas designed around daily routines, not brochure fantasies.",
    icon: UsersRound,
    color: "bg-brand-blue text-white",
  },
  {
    title: "For Comfort",
    copy: "Every detail reduces friction: bills, furniture, support, security, and clean storage.",
    icon: Home,
    color: "bg-brand-yellow text-brand-black",
  },
  {
    title: "For Connection",
    copy: "A living network with space to meet others and enough privacy to recharge.",
    icon: Sparkles,
    color: "bg-brand-purple text-white",
  },
];

export const footerLinks = [
  "Privacy",
  "Terms",
  "Accessibility",
  "Instagram",
  "TikTok",
  "LinkedIn",
];

export const quickStats = [
  { value: "8", label: "living zones" },
  { value: "24/7", label: "secure access" },
  { value: "1 bill", label: "everything included" },
];

export const heroTags = [
  { label: "Campus-close", icon: MapPin },
  { label: "All-inclusive", icon: Zap },
  { label: "Key-ready", icon: KeyRound },
  { label: "Coffee downstairs", icon: Coffee },
];
