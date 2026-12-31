import LanguageSwitcher from "@/components/LanguageSwitcher/LanguageSwitcher";
import BrandLogo from "@/components/shared/BrandLogo/BrandLogo";
import Link from "next/link";
import { CURRENT_YEAR, footerLinks } from "../footer.config";
import FooterSocialLinks from "../FooterSocialLinks/FooterSocialLinks";
import { useT } from "next-i18next/client";

export default function DesktopFooter() {
  const { t } = useT("common");
  return (
    <div className="flex flex-col gap-[10px]">
      <div className="flex flex-row justify-between items-center pb-3 border-b border-border">
        <BrandLogo />
        <ul className="flex flec-row justify-start gap-[15px] pb-[15px] lg:pb-0">
          {footerLinks.map((link) => (
            <li key={link.id}>
              <Link
                href={link.href}
                className="text-sm text-text-secondary hover:text-primary text-nowrap"
              >
                {t(link.labelKey)}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-[40px]">
          <LanguageSwitcher variant="footer" />
          <FooterSocialLinks />
        </div>
      </div>
      <span className="text-sm text-text-secondary font-medium">
        © {CURRENT_YEAR} Series Tracker. {t("footer.rights")}
      </span>
    </div>
  );
}
