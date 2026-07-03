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

export const navItems = ["Locations", "Living", "Units", "Community", "Contact"];

export const images = {
  hero:
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1800&q=86",
  heroSide:
    "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=900&q=84",
  athens:
    "https://images.unsplash.com/photo-1555993539-1732b0258235?auto=format&fit=crop&w=900&q=82",
  thessaloniki:
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=82",
  patras:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=82",
  lounge:
    "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1000&q=84",
  security:
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=84",
  support:
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1000&q=84",
  studio:
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=84",
  shared:
    "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1000&q=84",
  premium:
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1000&q=84",
  community:
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=84",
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
