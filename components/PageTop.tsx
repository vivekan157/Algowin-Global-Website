import Em from "./Em";
import Photo from "./Photo";

export default function PageTop({
  photo,
  alt,
  heading,
  lead,
  children,
}: {
  photo: string; // folder and name in public/images, without ".webp"
  alt: string;
  heading: string; // *words* start on a new line
  lead: string;
  children: React.ReactNode;
}) {
  return (
    <header className="sv-top">
      <Photo file={photo} alt={alt} top />
      <div className="wrap">
        <h1>
          <Em text={heading} />
        </h1>
        <p className="lead fade" style={{ animationDelay: ".45s" }}>
          {lead}
        </p>
        <div className="actions fade" style={{ animationDelay: ".6s" }}>
          {children}
        </div>
      </div>
    </header>
  );
}
