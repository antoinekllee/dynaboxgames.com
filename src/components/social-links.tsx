import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { links } from "@/lib/site";

const socials = [
  { label: "Instagram", href: links.instagram, Icon: FaInstagram },
  { label: "Twitter", href: links.twitter, Icon: FaTwitter },
  { label: "Facebook", href: links.facebook, Icon: FaFacebookF },
] as const;

type SocialLinksProps = {
  className?: string;
  iconClassName?: string;
};

export function SocialLinks({
  className = "",
  iconClassName = "size-5",
}: SocialLinksProps) {
  return (
    <ul aria-label="Social Bar" className={`flex items-center ${className}`}>
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex size-9 items-center justify-center transition-[color,translate] duration-300 hover:-translate-y-0.5 hover:text-coral"
          >
            <Icon aria-hidden className={iconClassName} />
          </a>
        </li>
      ))}
    </ul>
  );
}
