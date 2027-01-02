import Image from "next/image";

/** A product's own logo, from `public/images/logos`. Decoration: the product's name always sits beside it. */
export function ProductLogo({ slug, size = 34, className = "" }: { slug: string; size?: number; className?: string }) {
  return (
    <Image
      src={`/images/logos/${slug}.svg`}
      alt=""
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
    />
  );
}
