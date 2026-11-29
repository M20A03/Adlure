interface AdlureMarkProps {
  size?: "sm" | "lg";
  className?: string;
}

/**
 * Rose-gold "A" monogram mark for Adlure, tuned to sit cleanly
 * on the light editorial page surface without a dark backdrop.
 */
export function AdlureMark({ size = "sm", className = "" }: AdlureMarkProps) {
  const dims =
    size === "lg"
      ? "h-16 w-16 sm:h-20 sm:w-20"
      : "h-9 w-9";

  return (
    <span
      className={`inline-flex items-center justify-center bg-transparent ${dims} ${className}`}
    >
      <img
        src="/images/adlure-a.png"
        alt="Adlure"
        className="h-full w-full object-contain drop-shadow-[0_4px_14px_rgba(17,24,39,0.16)] brightness-95 contrast-105"
      />
    </span>
  );
}
