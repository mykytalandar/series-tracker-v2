import Container from "@/components/shared/Container/Container";
import Card from "@/components/UI/Card/Card";
import {
  BellRing,
  ChartColumn,
  ClockPlus,
  LibraryBig,
  type LucideIcon,
} from "lucide-react";
import { useT } from "next-i18next/client";

type FeaturesListType = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  icon: LucideIcon;
  variant: string;
};

const featuresList: FeaturesListType[] = [
  {
    id: "precision-timecode",
    titleKey: "features.precisionTimecode.title",
    descriptionKey: "features.precisionTimecode.description",
    icon: ClockPlus,
    variant: "purple",
  },
  {
    id: "personal-library",
    titleKey: "features.personalLibrary.title",
    descriptionKey: "features.personalLibrary.description",
    icon: LibraryBig,
    variant: "green",
  },
  {
    id: "watch-analytics",
    titleKey: "features.watchAnalytics.title",
    descriptionKey: "features.watchAnalytics.description",
    icon: ChartColumn,
    variant: "orange",
  },
  {
    id: "search-and-releases",
    titleKey: "features.searchAndReleases.title",
    descriptionKey: "features.searchAndReleases.description",
    icon: BellRing,
    variant: "purple",
  },
];

export default function FeaturesSection() {
  const { t } = useT("home");

  return (
    <section id="features">
      <Container>
        <div className="flex flex-col justify-center items-center gap-[5px]">
          <span className="text-primary text-sm font-semibold font-(family-name:--font-jet-brains) uppercase">
            {t("features.name")}
          </span>
          <h3 className="text-xl lg:text-3xl font-extrabold text-center">
            {t("features.title")}
          </h3>
          <span className="text-sm lg:text-base font-normal text-center text-text-secondary w-[95%]">
            {t("features.description")}
          </span>
        </div>
        <ul className="flex flex-col gap-[10px] mt-[25px] sm:grid sm:grid-cols-2 sm:grid-rows-2 sm:gap-[25px]">
          {featuresList.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.id} className="flex flex-row gap-[20px]">
                <div
                  className={`
                    feature-icon--${item.variant}
                    flex justify-center items-center 
                    p-2 min-h-[50px] min-w-[50px] max-h-[50px] rounded-[15px]
                  `}
                >
                  <Icon strokeWidth={2} size={25} />
                </div>
                <div className="flex flex-col gap-[6px]">
                  <h4 className="text-base font-semibold">{t(item.titleKey)}</h4>
                  <span className="font-normal text-sm text-text-secondary">
                    {t(item.descriptionKey)}
                  </span>
                </div>
              </Card>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
