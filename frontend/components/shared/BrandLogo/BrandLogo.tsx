import Link from "next/link";
import Logo from "../Logo/Logo";

export default function BrandLogo() {
  return (
    <Link href="/" className="flex gap-[10px] items-center">
      <Logo size={30} />
      <span className="text-lg font-bold leading-none">
        Series <br /> Tracker
      </span>
    </Link>
  );
}
