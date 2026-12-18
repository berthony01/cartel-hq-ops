import {
  LayoutDashboard,
  IdCard,
  Rocket,
  Sticker,
  Palette,
  FolderLock,
  MessageSquare,
  Send,
  Globe,
  Eye,
  FlaskConical,
  Radiation,
  Settings,
  ShieldHalf,
  Handshake,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  to: string;
  icon: LucideIcon;
  status?: "next" | "planned";
  /** Presentation only: surfaced as a primary destination in the mobile tab bar. */
  mobilePrimary?: boolean;
  /** Presentation only: shorter label used in the mobile tab bar. */
  mobileLabel?: string;
  /** Presentation only: rendered as a nested child of the item above it. */
  subordinate?: boolean;
  /** Presentation only: destination is the public network surface, outside the HQ shell. */
  external?: boolean;
  /**
   * Presentation only: hidden unless the server confirms platform ownership.
   * Hiding is NOT the security boundary — the route and Edge Function enforce.
   */
  ownerOnly?: boolean;
};

export type NavSection = {
  label: string;
  items: NavItem[];
};

export const NAV_SECTIONS: NavSection[] = [
  {
    label: "Start here",
    items: [
      { label: "Home", to: "/dashboard", icon: LayoutDashboard, mobilePrimary: true },
      { label: "Project Profile", to: "/project-profile", icon: IdCard },
      {
        label: "Launch",
        to: "/launch-control",
        icon: Rocket,
        mobilePrimary: true,
        mobileLabel: "Launch",
      },
    ],
  },
  {
    label: "Telegram",
    items: [
      {
        label: "Your Communities",
        to: "/telegram",
        icon: MessageSquare,
        mobilePrimary: true,
        mobileLabel: "Community",
      },
      { label: "Scheduled Stickers", to: "/distribution", icon: Send, subordinate: true },
    ],
  },
  {
    label: "Create",
    items: [
      {
        label: "Make Stickers",
        to: "/sticker-lab",
        icon: Sticker,
        mobilePrimary: true,
        mobileLabel: "Stickers",
      },
      { label: "Logo and Colors", to: "/brand-kit", icon: Palette, subordinate: true },
      { label: "Your Files", to: "/assets", icon: FolderLock, subordinate: true },
    ],
  },
  {
    label: "Discover",
    items: [
      { label: "Public Projects", to: "/network", icon: Globe, external: true },
      { label: "My Watchlist", to: "/watchlist", icon: Eye, subordinate: true },
      { label: "Partners", to: "/partners", icon: Handshake, subordinate: true },
    ],
  },
  {
    label: "Help and settings",
    items: [
      { label: "Settings and Billing", to: "/settings", icon: Settings },
      { label: "Help Guides", to: "/docs", icon: BookOpen, external: true, subordinate: true },
    ],
  },
  {
    label: "Owner Tools",
    items: [
      { label: "Owner Console", to: "/admin", icon: ShieldHalf, ownerOnly: true },
      { label: "Test Launch", to: "/chain-launcher", icon: FlaskConical, ownerOnly: true },
      { label: "Mainnet Launch", to: "/mainnet-canary", icon: Radiation, ownerOnly: true },
    ],
  },
];

export const MOBILE_PRIMARY_ITEMS: NavItem[] = NAV_SECTIONS.flatMap((section) =>
  section.items.filter((item) => item.mobilePrimary),
);

