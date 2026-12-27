import Link from "next/link";

export default function DemoLink({
  className = "btn btn-p",
}: {
  className?: string;
}) {
  return (
    <Link className={className} href="/demo">
      Book a demo
    </Link>
  );
}
