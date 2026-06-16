import {
  LayoutDashboard,
  ImagePlus,
  Video,
  Play,
  Clapperboard,
  History,
  CreditCard,
  User,
} from "lucide-react";

export const MENU = [
  {
    title: "HOME",

    items: [
      {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },

  {
    title: "AI CREATOR",

    items: [
      {
        name: "Prompt To Image",
        href: "/prompt-to-image",
        icon: ImagePlus,
      },

      {
        name: "Image To Video",
        href: "/image-to-video",
        icon: Video,
      },

      {
        name: "Motion Video",
        href: "/motion-video",
        icon: Play,
      },

      {
        name: "Storyboard",
        href: "/storyboard",
        icon: Clapperboard,
      },
    ],
  },

  {
    title: "ACCOUNT",

    items: [
      {
        name: "Billing",
        href: "/billing",
        icon: CreditCard,
      },

      {
        name: "Profile",
        href: "/profile",
        icon: User,
      },

      {
        name: "History",
        href: "/history",
        icon: History,
      },
    ],
  },
];
