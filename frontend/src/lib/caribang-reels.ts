import poster0 from "@/assets/caribang-instagram-DgsirTFIphV.jpg.asset.json";
import poster1 from "@/assets/caribang-instagram-Df-CQWSoHX2.jpg.asset.json";
import poster2 from "@/assets/caribang-instagram-Dg53SGtokDK.jpg.asset.json";
import poster3 from "@/assets/caribang-instagram-DhdbqkVIjFo.jpg.asset.json";
import poster4 from "@/assets/caribang-instagram-DhlsIuFxQw4.jpg.asset.json";
import video0 from "@/assets/caribang-reel-DgsirTFIphV.mp4.asset.json";
import video1 from "@/assets/caribang-reel-Df-CQWSoHX2.mp4.asset.json";
import video2 from "@/assets/caribang-reel-Dg53SGtokDK.mp4.asset.json";
import video3 from "@/assets/caribang-reel-DhdbqkVIjFo.mp4.asset.json";
import video4 from "@/assets/caribang-reel-DhlsIuFxQw4.mp4.asset.json";

/** Public Reels appearing on the Caribang profile, including collaborative posts. */
export const caribangReels = [
  { id: "DhlsIuFxQw4", href: "https://www.instagram.com/reel/DhlsIuFxQw4/", src: video4.url, poster: poster4.url },
  { id: "DhdbqkVIjFo", href: "https://www.instagram.com/reel/DhdbqkVIjFo/", src: video3.url, poster: poster3.url },
  { id: "DgsirTFIphV", href: "https://www.instagram.com/caribang/reel/DgsirTFIphV/", src: video0.url, poster: poster0.url },
  { id: "Df-CQWSoHX2", href: "https://www.instagram.com/caribang.festival/reel/Df-CQWSoHX2/", src: video1.url, poster: poster1.url },
  { id: "Dg53SGtokDK", href: "https://www.instagram.com/caribang.festival/reel/Dg53SGtokDK/", src: video2.url, poster: poster2.url },
] as const;