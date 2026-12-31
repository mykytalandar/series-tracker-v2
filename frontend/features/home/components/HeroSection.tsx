import Container from "@/components/shared/Container/Container";
import { ArrowRight } from "lucide-react";
import { getT } from "next-i18next/server";
import Image from "next/image";
import Link from "next/link";

export default async function HeroSection() {
  const { t } = await getT("home");
  return (
    <section>
      <Container className="sm:flex">
        <div className="flex flex-col justify-center gap-5">
          <h2 className="text-5xl font-extrabold">
            {t("hero.title.allYour")}
            {" "}
            <br className="sm:hidden" />
            {t("hero.title.series")} <br />
            <em className="text-primary not-italic">
              {t("hero.title.inOnePlace")}
            </em>
          </h2>
          <span className="font-medium tracking-tight text-text-secondary sm:w-[80%]">
            {t("hero.description")}
          </span>
          <Link
            href={"/login"}
            className="
              flex items-center justify-between
              text-button-text font-medium
              w-[160px] px-[20px] py-[12px]
              bg-primary rounded-[15px]
              lg:hover:bg-primary-hover
            "
          >
            {t("hero.getStarted")}
            <ArrowRight />
          </Link>
        </div>

        <div className="-mx-[10px] max-w-none block object-cover mt-[10px] sm:mt-0">
          <Image
            src="/card.v3.avif"
            width={800}
            height={500}
            alt="Card"
            className="image-card--light"
            loading="eager"
          />
          <Image
            src="/card-dark.avif"
            width={800}
            height={500}
            alt="Card"
            className="image-card--dark"
            loading="eager"
          />
        </div>
      </Container>
    </section>
  );
}
