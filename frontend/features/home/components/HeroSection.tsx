import Container from "@/components/shared/Container/Container";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section>
      <Container className="sm:flex">
        <div className="flex flex-col justify-center gap-5">
          <h2 className="text-5xl font-extrabold">
            All Your <br className="sm:hidden" />
            Series. <br />
            <em className="text-primary not-italic">In One Place.</em>
          </h2>
          <span className="font-medium tracking-tight text-text-secondary sm:w-[80%]">
            Organize your watchlist, track progress of every episode, and always
            come back to the moment you left off.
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
            Get Started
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
