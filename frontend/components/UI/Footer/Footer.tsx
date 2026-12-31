"use client";

import BrandLogo from "@/components/shared/BrandLogo/BrandLogo";
import Container from "@/components/shared/Container/Container";
import Link from "next/link";
import Image from "next/image";
import LanguageSwitcher from "@/components/LanguageSwitcher/LanguageSwitcher";

type FooterLinkType = {
  label: string;
  href: string;
  id: number;
};

const CURRENT_YEAR = 2026;
const PROJECT_LINK = "https://github.com/mykytalandar/series-tracker-v2";

const footerLinks: FooterLinkType[] = [
  { label: "About", href: PROJECT_LINK, id: 1 },
  { label: "FAQ", href: PROJECT_LINK, id: 2 },
  { label: "Privacy Policy", href: PROJECT_LINK, id: 3 },
  { label: "Terms of Service", href: PROJECT_LINK, id: 4 },
];

export default function Footer() {
  return (
    <footer className="pt-[20px] pb-[40px] lg:py-[30px] border-t-2 border-border">
      {/* Mobile/Tablet Footer */}
      <Container className="lg:hidden">
        <div className="flex flex-col gap-[15px]">
          <div className="flex flex-row justify-between">
            <BrandLogo />
            <LanguageSwitcher variant="footer" />
          </div>
          <ul className="flex flec-row justify-start gap-[15px] pb-[15px] border-b-2 border-border">
            {footerLinks.map((link) => (
              <li key={link.id}>
                <Link href={link.href} className="text-sm text-text-secondary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-row justify-between mt-[15px]">
          <span className="text-sm text-text-secondary font-medium">
            © {CURRENT_YEAR} Series Tracker. All rights reserved.
          </span>
          <a href={PROJECT_LINK}>
            <Image
              src="/GitHub_Invertocat_Black.svg"
              width={20}
              height={20}
              alt="Github Icon"
              className="github-icon--light"
            />
            <Image
              src="/GitHub_Invertocat_White.svg"
              width={20}
              height={20}
              alt="Github Icon"
              className="github-icon--dark"
            />
          </a>
        </div>
      </Container>

      {/* Desktop Footer */}
      <Container className="hidden lg:flex lg:flex-row lg:justify-between lg:items-center">
        <BrandLogo />
        <span className="text-sm text-text-secondary font-medium">
          © {CURRENT_YEAR} Series Tracker. All rights reserved.
        </span>
        <ul className="flex flec-row justify-start gap-[15px] pb-[15px] lg:pb-0">
          {footerLinks.map((link) => (
            <li key={link.id}>
              <Link
                href={link.href}
                className="text-sm text-text-secondary hover:text-primary"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <LanguageSwitcher variant="footer" />
      </Container>
    </footer>
  );
}
