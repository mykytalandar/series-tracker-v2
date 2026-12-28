import Container from "@/components/shared/Container/Container";
import Card from "@/components/UI/Card/Card";
import {
  BellRing,
  Bookmark,
  ChartColumn,
  CircleCheck,
  ClockPlus,
  LibraryBig,
  Search,
  type LucideIcon,
} from "lucide-react";

type FeaturesListType = {
  title: string;
  description: string;
  icon: LucideIcon;
  variant: string;
};

const featuresListV1: FeaturesListType[] = [
  {
    title: "Track Progress",
    description: "Save your watching position precisely.",
    icon: CircleCheck,
    variant: "purple",
  },
  {
    title: "Discover More",
    description: "Find new series with ease.",
    icon: Search,
    variant: "green",
  },
  {
    title: "View Statistics",
    description: "Get insights about your watching habits.",
    icon: ChartColumn,
    variant: "orange",
  },
  {
    title: "Plan Ahead",
    description: "Add series to your watchlist.",
    icon: Bookmark,
    variant: "purple",
  },
];

const featuresListV2: FeaturesListType[] = [
  {
    title: "Precision Timecode to the Second",
    description: "Never wonder what minute you stopped at. Pinpoint exact timestamps in every episode.",
    icon: ClockPlus,
    variant: "purple",
  },
  {
    title: "Complete Personal Library",
    description: "Categorize into Watching, Plan to Watch, Completed, and Dropped with one tap.",
    icon: LibraryBig,
    variant: "green",
  },
  {
    title: "Deep Watch Analytics",
    description: "Analyze total watch time, favorite genres, and binge-watching habits.",
    icon: ChartColumn,
    variant: "orange",
  },
  {
    title: "Instant Search & Releases",
    description: "Get notified about new seasons and discover your next favorite show.",
    icon: BellRing,
    variant: "purple",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features">
      <Container>
        <div className="flex flex-col justify-center items-center gap-[5px]">
          <span className="text-primary text-sm  font-semibold font-(family-name:--font-jet-brains)">
            FEATURES
          </span>
          <h3 className="text-xl lg:text-3xl font-extrabold text-center">
            Why Series Tracker ?
          </h3>
          <span className="text-sm lg:text-base font-normal text-center text-text-secondary w-[95%]">
            Everything you need to keep track of your favorite series.
          </span>
        </div>
        <ul className="flex flex-col gap-[10px] mt-[25px] sm:grid sm:grid-cols-2 sm:grid-rows-2 sm:gap-[25px]">
          {featuresListV2.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="flex flex-row gap-[20px]">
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
                  <h4 className="text-base font-semibold">{item.title}</h4>
                  <span className="font-normal text-sm text-text-secondary">
                    {item.description}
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
