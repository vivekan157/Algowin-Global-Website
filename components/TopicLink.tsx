"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// On the same page only the hash changes; BizList listens for "hashchange".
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
        if (href.split("#")[0] !== pathname) return;
        e.preventDefault();
        history.pushState(null, "", href);
        window.dispatchEvent(new HashChangeEvent("hashchange"));
      }}
    >
      {children}
    </Link>
  );
}
