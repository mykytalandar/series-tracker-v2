export const PROJECT_LINK = "https://github.com/mykytalandar/series-tracker-v2";
export const CURRENT_YEAR = new Date().getFullYear();

type FooterLinkType = {
  labelKey: string;
  href: string;
  id: string;
};

export const footerLinks: FooterLinkType[] = [
  { labelKey: "footer.about", href: PROJECT_LINK, id: "about" },
  { labelKey: "footer.faq", href: PROJECT_LINK, id: "faq" },
  { labelKey: "footer.privacyPolicy", href: PROJECT_LINK, id: "privacy" },
  { labelKey: "footer.terms", href: PROJECT_LINK, id: "terms" },
];

type FooterSocialLinkType = {
  label: string;
  href: string;
  imageSrc: {
    light: string;
    dark: string;
  };
};

export const footerSocialLinks: FooterSocialLinkType[] = [
  {
    label: "GitHub",
    href: PROJECT_LINK,
    imageSrc: {
      light: "/GitHub_Invertocat_Black.svg",
      dark: "/GitHub_Invertocat_White.svg",
    },
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/landar-mykyta/",
    imageSrc: {
      light: "/LinkedIn_Black.svg",
      dark: "/LinkedIn_White.svg",
    },
  },
];
