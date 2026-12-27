import Container from "@/components/shared/Container/Container";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section>
      <Container className="flex flex-col gap-5">
        <h2 className="text-5xl font-extrabold">
          All Your <br />
          Series. <br />
          <em className="text-primary not-italic">In One Place.</em>
        </h2>
        <span className="font-medium tracking-tight text-text-secondary">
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
        "
        >
          Get Started
          <ArrowRight />
        </Link>
      </Container>
    </section>
  );
}
