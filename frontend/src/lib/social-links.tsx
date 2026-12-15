import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
  type SocialItem,
} from "@/components/ui/social-media";

export const INSTAGRAM_URL = "https://www.instagram.com/caribang/";
export const FACEBOOK_URL = "https://www.facebook.com/share/1SDPutBfmy/?mibextid=wwXIfr";

export const YOUTUBE_URL = "https://www.youtube.com/@caribang";

export const socialItems: SocialItem[] = [
  {
    href: INSTAGRAM_URL,
    ariaLabel: "Caribang on Instagram",
    tooltip: "Instagram",
    color: "#E4405F",
    icon: <InstagramIcon />,
  },
  {
    href: FACEBOOK_URL,
    ariaLabel: "Caribang on Facebook",
    tooltip: "Facebook",
    color: "#1877F2",
    icon: <FacebookIcon />,
  },
  {
    href: YOUTUBE_URL,
    ariaLabel: "Caribang on YouTube",
    tooltip: "YouTube",
    color: "#FF0000",
    icon: <YoutubeIcon />,
  },
];
