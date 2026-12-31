import LanguageSwitcher from "@/components/LanguageSwitcher/LanguageSwitcher";
import BrandLogo from "@/components/shared/BrandLogo/BrandLogo";
import Link from "next/link";
import { CURRENT_YEAR, footerLinks } from "../footer.config";
import FooterSocialLinks from "../FooterSocialLinks/FooterSocialLinks";
import { useT } from "next-i18next/client";

export default function MobileFooter() {
  const { t } = useT("common");
  return (
    <>
      <div className="flex flex-col gap-[15px]">
        <div className="flex flex-row justify-between">
          <BrandLogo />
          <LanguageSwitcher variant="footer" />
        </div>
        <ul className="flex flec-row justify-start gap-[15px] pb-[15px] border-b-2 border-border">
          {footerLinks.map((link) => (
            <li key={link.id} className="flex ">
              <Link href={link.href} className="text-sm font-normal text-text-secondary text-center">
                {t(link.labelKey)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-row justify-between mt-[15px]">
        <span className="text-sm text-text-secondary font-medium">
          © {CURRENT_YEAR} Series Tracker. {t("footer.rights")}
        </span>
        <FooterSocialLinks />
      </div>
    </>
  );
}
