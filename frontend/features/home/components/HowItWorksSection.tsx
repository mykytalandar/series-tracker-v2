"use client";

import Container from "@/components/shared/Container/Container";
import Card from "@/components/UI/Card/Card";
import {
  ChartNoAxesCombined,
  CirclePlus,
  ListPlus,
  type LucideIcon,
} from "lucide-react";
import { useT } from "next-i18next/client";

type StepsType = {
  id: string;
  stepKey: string;
  labelKey: string;
  subtitleKey: string;
  icon: LucideIcon;
};

const steps: StepsType[] = [
  {
    id: "step-01",
    stepKey: "howItWorks.steps.step01.number",
    labelKey: "howItWorks.steps.step01.label",
    subtitleKey: "howItWorks.steps.step01.subtitle",
    icon: CirclePlus,
  },
  {
    id: "step-02",
    stepKey: "howItWorks.steps.step02.number",
    labelKey: "howItWorks.steps.step02.label",
    subtitleKey: "howItWorks.steps.step02.subtitle",
    icon: ListPlus,
  },
  {
    id: "step-03",
    stepKey: "howItWorks.steps.step03.number",
    labelKey: "howItWorks.steps.step03.label",
    subtitleKey: "howItWorks.steps.step03.subtitle",
    icon: ChartNoAxesCombined,
  },
];

export default function HowItWorksSection() {
  const { t } = useT("home");

  return (
    <section
      id="how-it-works"
      className="bg-surface-elevated pt-[30px] pb-[40px] lg:py-[40px]"
    >
      <Container>
        <div className="flex flex-col justify-center items-center gap-[5px]">
          <span className="text-primary text-sm font-semibold font-(family-name:--font-jet-brains) uppercase">
            {t("howItWorks.name")}
          </span>
          <h3 className="text-lg lg:text-3xl font-extrabold text-center">
            {t("howItWorks.title")}
          </h3>
          <span className="text-sm lg:text-base font-normal text-center text-text-secondary w-[95%]">
            {t("howItWorks.description")}
          </span>
        </div>

        <ul className="flex flex-col gap-[10px] lg:gap-[25px] mt-[25px] lg:mt-[40px] sm:flex-row">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <Card key={step.id} className="flex flex-col gap-[10px]">
                <div className="flex flex-row justify-between items-center">
                  <span
                    className="
                        text-sm font-semibold text-primary font-(family-name:--font-jet-brains) text-center uppercase
                        py-1 px-2 w-[80px] bg-surface-hover rounded-[8px]
                        border border-primary
                      "
                  >
                    {t(step.stepKey)}
                  </span>
                  <Icon
                    size={25}
                    strokeWidth={1.5}
                    className="text-[#777587]"
                  />
                </div>
                <div className="flex flex-col gap-[8px]">
                  <h4 className="text-base font-semibold">{t(step.labelKey)}</h4>
                  <span className="block text-left text-sm font-normal text-center text-text-secondary">
                    {t(step.subtitleKey)}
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
