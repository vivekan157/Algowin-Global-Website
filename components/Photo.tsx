import Image from "next/image";

// file: folder and name in public/images, without ".webp": "telecom/top". top: loaded first. on: the one showing in a list.
export default function Photo({
  file,
  alt,
  top,
  on,
  sizes = "(max-width: 900px) 100vw, (max-width: 1888px) 50vw, 944px", // half of the page, which stops growing
}: {
  file: string;
  alt: string;
  top?: boolean;
  on?: boolean;
  sizes?: string;
}) {
  return (
    <figure className={on ? "slot on" : "slot"}>
      <Image
        src={`/images/${file}.webp`}
        alt={alt}
        fill
        quality={90} // Next.js lowers this for AVIF (90 becomes 56): at its usual 75 the photos lose detail
        sizes={top ? "100vw" : sizes}
        preload={top}
        fetchPriority={top ? "high" : undefined}
      />
    </figure>
  );
}
