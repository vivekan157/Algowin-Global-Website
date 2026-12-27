"use client";

export default function ScrollButton({
  top,
  className = "btn btn-g",
  children,
}: {
  top?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={(e) => {
        if (top) window.scrollTo({ top: 0, behavior: "smooth" });
        else
          e.currentTarget
            .closest("header")
            ?.nextElementSibling?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      {children}
    </button>
  );
}
