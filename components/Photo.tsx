import Image from "next/image";

// file: name in public/images, without ".jpg". top: loaded first. on: the one showing in a list.
export default function Photo({
  file,
  alt,
  top,
  on,
  sizes = "(max-width: 900px) 100vw, 50vw",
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
        src={`/images/${file}.jpg`}
        alt={alt}
        fill
        sizes={top ? "100vw" : sizes}
        preload={top}
        fetchPriority={top ? "high" : undefined}
      />
    </figure>
  );
}
