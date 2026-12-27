import Container from "@/components/shared/Container/Container";
import Card from "@/components/UI/Card/Card";
import {
  Bookmark,
  ChartColumn,
  CircleCheck,
  Search,
  type LucideIcon,
} from "lucide-react";

type FeaturesListType = {
  title: string;
  description: string;
  icon: LucideIcon;
  variant: string;
};

const featuresList: FeaturesListType[] = [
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

export default function FeaturesSection() {
  return (
    <section id="features" className="pt-[30px]">
      <Container>
        <div className="flex flex-col justify-center items-center gap-[5px]">
          <span className="text-primary text-sm font-semibold font-(family-name:--font-jet-brains)">
            FEATURES
          </span>
          <h3 className="text-xl font-extrabold text-center">
            Why Series Tracker ?
          </h3>
          <span className="text-sm font-normal text-center text-text-secondary w-[95%]">
            Everything you need to keep track of your favorite series.
          </span>
        </div>
        <ul className="flex flex-col gap-[10px] mt-[25px]">
          {featuresList.map((item) => {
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
                  <Icon strokeWidth={2.5} size={25} />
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
