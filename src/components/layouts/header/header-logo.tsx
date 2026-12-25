import Image from "next/image";
import Link from "next/link";

export default function HeaderLogo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2 py-1 pl-1">
      <Image
        src="/assets/brand/fieldnotes-mark.png"
        width={36}
        height={36}
        alt=""
      />
      <span className="text-lg font-bold tracking-tight">Arcade Fieldnotes</span>
    </Link>
  );
}
