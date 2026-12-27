"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// A link to a #topic of the page it is on only changes the hash; BizList listens for "hashchange".
// Every other link works as a plain Link.
export default function TopicLink({
  href,
  className,
  ref,
  children,
}: {
  href: string;
  className?: string;
  ref?: React.Ref<HTMLAnchorElement>;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <Link
      href={href}
      className={className}
      ref={ref}
      onNavigate={(e) => {
        if (!href.includes("#") || href.split("#")[0] !== pathname) return;
        e.preventDefault();
        history.pushState(null, "", href);
        window.dispatchEvent(new HashChangeEvent("hashchange"));
      }}
    >
      {children}
    </Link>
  );
}
