import Image from "next/image";

type Props = {
  priority?: boolean;
  className?: string;
  float?: boolean;
};

const BRAND_IMAGE = "/images/brand-banner.png";

export function ProductVisual({
  priority = false,
  className = "",
  float = false,
}: Props) {
  return (
    <div className={`relative ${className}`}>
      <div
        className={`relative overflow-hidden rounded-[1.5rem] border border-tea-gold/30 bg-tea-red shadow-[0_30px_80px_-40px_rgba(122,15,22,0.7)] ${
          float ? "animate-soft-float" : ""
        }`}
      >
        <div className="relative aspect-[1397/768]">
          <Image
            src={BRAND_IMAGE}
            alt="هویت بصری چای نور — Premium Black Tea"
            fill
            priority={priority}
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 42vw"
          />
        </div>
      </div>
      <div className="pointer-events-none absolute -bottom-3 left-6 right-6 h-8 rounded-full bg-tea-red/20 blur-2xl" />
    </div>
  );
}
