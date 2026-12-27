"use client";

import BrandLogo from "@/components/shared/BrandLogo/BrandLogo";
import Container from "@/components/shared/Container/Container";
import Link from "next/link";
import githubIconBlack from "../../../public/GitHub_Invertocat_Black.svg";
import githubIconWhite from "../../../public/GitHub_Invertocat_White.svg";
import Image from "next/image";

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
    <footer className="pt-[20px] pb-[40px] border-t-2 border-border">
      <Container>
        <div className="flex flex-col gap-[15px]">
          <div className="flex flex-row justify-between">
            <BrandLogo />
            <div>EN--</div>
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
              src={githubIconBlack}
              width={20}
              height={20}
              alt="Github Icon"
              className="github-icon--light"
            />
            <Image
              src={githubIconWhite}
              width={20}
              height={20}
              alt="Github Icon"
              className="github-icon--dark"
            />
          </a>
        </div>
      </Container>
    </footer>
  );
}
