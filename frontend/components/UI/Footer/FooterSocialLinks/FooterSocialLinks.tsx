import Image from "next/image";
import { footerSocialLinks } from "../footer.config";

export default function FooterSocialLinks() {
  return (
    <ul className="flex flex-row gap-[20px] items-center">
      {footerSocialLinks.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
          >
            <Image
              src={link.imageSrc.light}
              width={25}
              height={25}
              alt={`${link.label} Icon`}
              className={`${link.label.toLowerCase()}-icon--light w-[25px] h-[25px] transition duration-200 hover:opacity-40`}
            />
            <Image
              src={link.imageSrc.dark}
              width={25}
              height={25}
              alt={`${link.label} Icon`}
              className={`${link.label.toLowerCase()}-icon--dark w-[25px] h-[25px] transition duration-200 hover:opacity-40`}
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
