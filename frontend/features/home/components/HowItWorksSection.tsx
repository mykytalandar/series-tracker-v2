"use client";

import Container from "@/components/shared/Container/Container";
import Card from "@/components/UI/Card/Card";
import {
  ChartNoAxesCombined,
  CirclePlus,
  ListPlus,
  type LucideIcon,
} from "lucide-react";

type StepsType = {
  step: string;
  label: string;
  subtitle: string;
  icon: LucideIcon;
};

const steps: StepsType[] = [
  {
    step: "STEP 01",
    label: "Create your account",
    subtitle: "Sign up in seconds to get started with your personal library.",
    icon: CirclePlus,
  },
  {
    step: "STEP 02",
    label: "Add series to your library",
    subtitle: "Find your favorite TV shows and add them to your watchlist.",
    icon: ListPlus,
  },
  {
    step: "STEP 03",
    label: "Track your progress",
    subtitle:
      "Keep track of watched episodes and always know where you left off.",
    icon: ChartNoAxesCombined,
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-surface-elevated pt-[30px] pb-[40px] lg:py-[40px]">
      <Container>
        <div className="flex flex-col justify-center items-center gap-[5px]">
          <span className="text-primary text-sm font-semibold font-(family-name:--font-jet-brains)">
            HOW IT WORKS
          </span>
          <h3 className="text-lg lg:text-3xl font-extrabold text-center">
            Three steps to total series control
          </h3>
          <span className="text-sm lg:text-base font-normal text-center text-text-secondary w-[95%]">
            Three simple steps to absolute mastery over your watch progress
          </span>
        </div>

        <ul className="flex flex-col gap-[10px] lg:gap-[25px] mt-[25px] lg:mt-[40px] sm:flex-row">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <Card key={step.label} className="flex flex-col gap-[10px]">
                <div className="flex flex-row justify-between items-center">
                  <span
                    className="
                        text-sm font-semibold text-primary font-(family-name:--font-jet-brains) text-center
                        py-1 px-2 w-[80px] bg-surface-hover rounded-[8px]
                        border border-primary
                      "
                  >
                    {step.step}
                  </span>
                  <Icon
                    size={25}
                    strokeWidth={1.5}
                    className="text-[#777587]"
                  />
                </div>
                <div>
                  <h4 className="text-base font-semibold">{step.label}</h4>
                  <span className="block text-left text-sm font-normal text-center text-text-secondary mt-[5px]">
                    {step.subtitle}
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
