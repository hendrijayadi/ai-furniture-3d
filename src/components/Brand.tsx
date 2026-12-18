import Link from "next/link";

export function CubeGlyph({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden>
      <path d="M12 2.8 20 7v10l-8 4.2L4 17V7l8-4.2Z" />
      <path d="M4 7l8 4.2L20 7M12 11.2v10" />
      <path d="M8 4.9l8 4.2" opacity=".55" />
    </svg>
  );
}

export function Logo({ size = 44 }: { size?: number }) {
  return (
    <span className="logo" style={{ width: size, height: size }}>
      <CubeGlyph size={size / 2} />
    </span>
  );
}

export function BrandLockup({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="row g12" aria-label="Forma Studio home">
      <Logo />
      <span className="col">
        <span className="label-md t-primary">Forma Studio</span>
        <span className="para-xs t-secondary">AI furniture in 3D</span>
      </span>
    </Link>
  );
}
