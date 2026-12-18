/* eslint-disable @next/next/no-img-element */
export function Stage({ img, alt = "", className = "", style, spin = true }: { img: string; alt?: string; className?: string; style?: React.CSSProperties; spin?: boolean }) {
  return (
    <div className={`stage ${spin ? "spin" : ""} ${className}`} style={style}>
      <img className="ring" src="/figma/floor-ring.svg" alt="" />
      <img className="arc" src="/figma/rotation-arc.svg" alt="" />
      <div className="model">
        <img src={img} alt={alt} />
      </div>
    </div>
  );
}
