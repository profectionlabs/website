import Image from "next/image";

export type ScreenshotShape = "phone" | "desktop";

/**
 * Device frame for an app screenshot.
 *
 * Deliberately a thin bezel rather than a photographic device mockup: the
 * screenshot is the evidence, and a glossy render would compete with it.
 *
 * Radius is the one place this page runs two values, and the rule is the
 * device: a phone is 28px because phones are, a desktop window is 10px
 * because windows are. Nothing else on the site mixes radii.
 */
const SHAPES: Record<ScreenshotShape, { aspect: string; radius: string }> = {
  // 19.5:9 portrait, which is what every current iPhone captures.
  phone: { aspect: "aspect-[9/19.5]", radius: "rounded-[1.75rem]" },
  // 16:10 landscape, the common desktop capture.
  desktop: { aspect: "aspect-[16/10]", radius: "rounded-[0.625rem]" },
};

export default function Screenshot({
  src,
  alt,
  shape = "phone",
  priority = false,
  sizes = "(max-width: 768px) 60vw, 420px",
  className = "",
}: {
  src: string;
  alt: string;
  shape?: ScreenshotShape;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const { aspect, radius } = SHAPES[shape];

  return (
    <div
      className={`relative ${aspect} ${radius} overflow-hidden border border-smoke-800 bg-smoke-900 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.9)] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
      {/* Inner hairline, so the frame reads as an edge rather than a border. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${radius} ring-1 ring-inset ring-white/5`}
      />
    </div>
  );
}
