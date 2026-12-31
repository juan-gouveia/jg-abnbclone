import Link from "next/link";

interface SiteLogoProps {
  onClick?: () => void;
}

export const SiteLogo = ({ onClick }: SiteLogoProps) => {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Staybnb home"
      className="text-xl font-bold text-rose-500 transition-colors hover:text-rose-600"
    >
      staybnb
    </Link>
  );
};