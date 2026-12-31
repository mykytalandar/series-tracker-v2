import type { I18nConfig } from "next-i18next/proxy";

const i18nConfig: I18nConfig = {
  supportedLngs: ["en", "uk", "pl"],
  fallbackLng: "en",
  defaultNS: "common",
  ns: ["common", "home", "sidebar"],
  // bundled with the app, so it works on every host
  resourceLoader: (language, namespace) =>
    import(`./app/i18n/locales/${language}/${namespace}.json`),
};

export default i18nConfig;
