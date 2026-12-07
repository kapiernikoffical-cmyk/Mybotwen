import { cn } from "@/lib/utils";

export function SilverMark({
  className,
  showWord = true,
}: {
  className?: string;
  showWord?: boolean;
}) {
  return (
    <a href="#home" className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative grid size-10 shrink-0 place-items-center">
        <span className="absolute inset-0 rounded-full border border-foreground/25" />
        <span className="absolute inset-[3px] rounded-full border border-foreground/50" />
        <img
          src="/portrait.jpg"
          alt="SILVERXM"
          className="size-7 rounded-full object-cover object-[center_22%]"
        />
      </span>
      {showWord ? (
        <span className="text-[11px] font-semibold tracking-[0.32em] text-foreground">
          SILVERXM
        </span>
      ) : null}
    </a>
  );
}
