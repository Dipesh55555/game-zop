import Link from "next/link";
import Image from "next/image";

export default function HeaderLogo() {
  return (
    <Link href="/" className="pl-1">
      <picture>
        <source
          media="(prefers-color-scheme: dark)"
          srcSet="/assets/brand/gamezop-logo-dark.webp"
        />
        <Image
          src="/assets/brand/gamezop-logo-light.webp"
          width={154}
          height={40}
          alt="Gamezop Logo"
          className="object-contain"
        />
      </picture>
    </Link>
  );
}
