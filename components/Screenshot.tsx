import Image from "next/image";

/**
 * Device frame for an app screenshot.
 *
 * Deliberately a thin bezel rather than a photographic phone mockup: the
 * screenshot is the evidence, and a glossy device render would compete with
 * it. Sized for a 19.5:9 phone capture, which is what every current iPhone
 * produces.
 */
export default function Screenshot({
  src,
  alt,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-[9/19.5] overflow-hidden rounded-[1.75rem] border border-smoke-800 bg-smoke-900 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.9)] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 60vw, 300px"
        priority={priority}
        className="object-cover"
      />
      {/* Inner hairline, so the frame reads as an edge rather than a border. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/5"
      />
    </div>
  );
}
