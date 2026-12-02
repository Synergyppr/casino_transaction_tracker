import Image from "next/image";

export function BrandLogo({ size = 32 }: { size?: number }) {
  return (
    <Image
      src="/branding/casino-del-mar.svg"
      alt="Casino del Mar crown chip logo"
      width={size}
      height={size}
      className="shrink-0 object-contain"
    />
  );
}
