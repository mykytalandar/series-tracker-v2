import Link from "next/link";
import Logo from "../Logo/Logo";

export default function BrandLogo() {
  return (
    <Link href="/" className="flex gap-[10px] items-center lg:hover:text-primary">
      <Logo size={30} />
      <span className="text-lg font-bold leading-none lg:text-xl">
        Series <br /> Tracker
      </span>
    </Link>
  );
}
