import { BrandLogo } from "./BrandLogo";

export function SidebarBrand({ propertyName }: { propertyName: string }) {
  return (
    <div className="min-w-0 text-center">
      <div className="mb-2.5 flex justify-center">
        <BrandLogo size={40} />
      </div>
      <p className="casino-login-wordmark text-[22px] leading-tight text-foreground">
        Casino del Mar
      </p>
      <div className="mt-3 border-t border-[var(--brand-gold)]/20 pt-2.5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--brand-gold-text)]">
          Satellite
        </p>
        <p className="mt-1 break-words text-lg font-medium leading-relaxed text-foreground">
          {propertyName}
        </p>
      </div>
    </div>
  );
}
