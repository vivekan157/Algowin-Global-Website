import Em from "./Em";
import Photo from "./Photo";

export default function PageTop({
  photo,
  alt,
  crumb,
  heading,
  lead,
  children,
}: {
  photo: string; // name in public/images, without ".jpg"
  alt: string;
  crumb?: React.ReactNode;
  heading: string; // *words* show in yellow
  lead: string;
  children: React.ReactNode;
}) {
  const [headingDelay, leadDelay] = crumb ? [".1s", ".2s"] : ["0s", ".15s"];
  return (
    <header className="sv-top">
      <Photo file={photo} alt={alt} top />
      <div className="wrap">
        {crumb && <p className="tp-k fade">{crumb}</p>}
        <h1 className="fade" style={{ animationDelay: headingDelay }}>
          <Em text={heading} />
        </h1>
        <p className="lead fade" style={{ animationDelay: leadDelay }}>
          {lead}
        </p>
        <div className="actions fade" style={{ animationDelay: ".3s" }}>
          {children}
        </div>
      </div>
    </header>
  );
}
