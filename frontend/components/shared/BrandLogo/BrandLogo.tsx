import Link from "next/link";
import Logo from "../Logo/Logo";
import { useT } from "next-i18next/client";

export default function BrandLogo() {
  const { i18n } = useT("common");

  const locale = i18n.resolvedLanguage;

  return (
    <Link
      href={`/${locale}`}
      className="flex gap-[10px] items-center lg:hover:text-primary"
    >
      <Logo size={30} />
      <span className="text-lg font-bold leading-none lg:text-xl">
        Series <br /> Tracker
      </span>
    </Link>
  );
}
