import Image from "next/image";

/** The textured background behind every illustration. The parent must be `relative`. */
export function Texture({
  name,
  sizes,
  loading = "lazy",
}: {
  name: string;
  sizes: string;
  loading?: "lazy" | "eager";
}) {
  return (
    <Image
      src={`/images/textures/${name}.webp`}
      alt=""
      fill
      sizes={sizes}
      loading={loading}
      className="-z-10 object-cover"
    />
  );
}
