import Image from "next/image";
import Link from "next/link";
import lockup from "@/public/brand/neel-lockup.svg";
import lockupReversed from "@/public/brand/neel-lockup-reversed.svg";

/** The Neel lockup as a home link. `reversed` is for indigo backgrounds. */
export function Logo({
  href,
  label,
  reversed = false,
  height = 40,
}: {
  href: string;
  label: string;
  reversed?: boolean;
  height?: number;
}) {
  const src = reversed ? lockupReversed : lockup;
  const width = Math.round((src.width / src.height) * height);
  return (
    <Link href={href} className="inline-flex shrink-0 rounded-control">
      <Image src={src} alt={label} width={width} height={height} priority={!reversed} />
    </Link>
  );
}
