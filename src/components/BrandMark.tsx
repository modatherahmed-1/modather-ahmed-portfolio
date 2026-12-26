export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#D4A017]/45 bg-[#101010] shadow-[0_0_24px_-6px_rgba(212,160,23,0.55)]">
        <span className="font-display text-sm font-bold tracking-tight text-white">
          M<span className="text-[#D4A017]">A</span>
        </span>
        <span
          aria-hidden="true"
          className="absolute -right-0.5 -bottom-0.5 h-2 w-2 rounded-full border border-[#000000] bg-[#D4A017]"
        />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-sm font-semibold tracking-wide text-white">
            Modather<span className="text-[#D4A017]">.</span>
          </span>
          <span className="mt-0.5 font-mono text-[10px] tracking-[0.16em] text-[#A0AEC0] uppercase">
            Backend Dev
          </span>
        </span>
      )}
    </span>
  );
}
