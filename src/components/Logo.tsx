import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  /** نمایش نام انگلیسی کنار لوگو (لوگو خودش «چای نور» دارد) */
  showText?: boolean;
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { box: "h-10 w-10", px: 40 },
  md: { box: "h-12 w-12", px: 48 },
  lg: { box: "h-16 w-16", px: 64 },
} as const;

export function Logo({
  className = "",
  showText = false,
  variant = "dark",
  size = "md",
}: LogoProps) {
  const dim = sizes[size];
  const textClass = variant === "light" ? "text-tea-cream" : "text-tea-red";
  const goldClass = "text-tea-gold";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 ${className}`}
      aria-label="چای نور — بازگشت به خانه"
    >
      <span
        className={`relative ${dim.box} shrink-0 overflow-hidden rounded-full border border-tea-gold/35 bg-white shadow-sm transition group-hover:border-tea-gold group-hover:shadow-md`}
      >
        <Image
          src="/images/logo.jpg"
          alt="لوگوی چای نور"
          width={dim.px}
          height={dim.px}
          className="h-full w-full object-cover"
          priority
        />
      </span>
      {showText ? (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-lg tracking-[0.18em] ${textClass} transition-colors group-hover:text-tea-red-soft`}
          >
            CHAI NOOR
          </span>
          <span className={`mt-1 font-script text-base ${goldClass}`}>Tea Noor</span>
        </span>
      ) : null}
    </Link>
  );
}
