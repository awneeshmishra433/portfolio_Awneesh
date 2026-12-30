import { HiOutlineEnvelope } from "react-icons/hi2";
import { SiGithub, SiLeetcode, SiLinkedin } from "react-icons/si";
import type { SocialLink } from "@/data/portfolio";

interface SocialIconProps {
  id: SocialLink["id"];
  className?: string;
}

export function SocialIcon({ id, className = "h-4 w-4" }: SocialIconProps) {
  switch (id) {
    case "github":
      return <SiGithub className={className} aria-hidden="true" />;
    case "linkedin":
      return <SiLinkedin className={className} aria-hidden="true" />;
    case "leetcode":
      return <SiLeetcode className={className} aria-hidden="true" />;
    case "email":
      return <HiOutlineEnvelope className={className} aria-hidden="true" />;
  }
}
