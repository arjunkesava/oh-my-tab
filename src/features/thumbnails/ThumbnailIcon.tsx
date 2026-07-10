import { getMonogram } from "@/utilities/url";

interface ThumbnailIconProps {
  name: string;
  icon?: string;
  size: number;
  color?: string;
}

/**
 * Renders a thumbnail image with a colored monogram fallback when no icon is
 * available or the image fails to load.
 */
export function ThumbnailIcon({ name, icon, size, color }: ThumbnailIconProps) {
  const monogram = getMonogram(name);

  return (
    <div
      className="flex items-center justify-center overflow-hidden rounded-2xl bg-foreground-inverse/95 shadow-lg ring-1 ring-foreground-inverse/30 transition-all duration-300 group-hover:shadow-2xl group-hover:ring-foreground-inverse/60"
      style={{ width: size, height: size }}
    >
      {icon ? (
        <img
          src={icon}
          alt=""
          className="h-3/5 w-3/5 object-contain"
          onError={(event) => {
            // Hide broken images so the monogram sibling shows through.
            event.currentTarget.style.display = "none";
            const fallback = event.currentTarget
              .nextElementSibling as HTMLElement | null;
            if (fallback) {
              fallback.style.display = "flex";
            }
          }}
        />
      ) : null}
      <span
        className="h-full w-full items-center justify-center text-lg font-semibold text-foreground-inverse"
        style={{
          display: icon ? "none" : "flex",
          backgroundColor: color ?? "#4b5563",
        }}
      >
        {monogram}
      </span>
    </div>
  );
}
