import Image from "next/image";

export type Person = "ngozi" | "tunde" | "ada" | "kemi" | "bisi" | "sade" | "emeka";

/** A small photo of a person. Decoration inside a picture, so it has no text of its own. */
export function Face({ name, size, className = "" }: { name: Person; size: number; className?: string }) {
  return (
    <Image
      src={`/images/faces/${name}.webp`}
      alt=""
      width={size}
      height={size}
      className={`shrink-0 object-cover ${className}`}
    />
  );
}
