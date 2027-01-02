import { ViewTransition } from "react";

// Page change: the new page fades in over the old one (SiteEffects.css).
// Only the empty <i> is inside ViewTransition. That way React starts the change but leaves the picture of the whole
// window to the browser, which fades as one wherever the page is scrolled. Around the page itself, every part would fade alone.
// Next gives each page its own copy only one folder deep, so a folder that holds several pages needs this file too.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ViewTransition enter="page" exit="page" default="none">
        <i className="page-change" aria-hidden="true" />
      </ViewTransition>
      {children}
    </>
  );
}
