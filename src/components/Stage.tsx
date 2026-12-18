"use client";
/* eslint-disable @next/next/no-img-element */
import { Viewport3D, paramsForImg, type Params } from "./three";

/** Product stage. Renders the live 3D model when one exists for the image, else the static render. */
export function Stage({ img, alt = "", className = "", style, spin = true, params, interactive = true, fit = 1.05 }: { img: string; alt?: string; className?: string; style?: React.CSSProperties; spin?: boolean; params?: Params; interactive?: boolean; fit?: number }) {
  const p = params ?? paramsForImg(img);
  if (p) {
    return (
      <div className={`stage stage-3d ${className}`} style={style} role="img" aria-label={alt || "3D model"}>
        <Viewport3D models={[{ p, id: "m" }]} autoRotate={spin} grid={false} controls={interactive} enableZoom={false} fitPadding={fit} style={{ position: "absolute", inset: 0 }} />
      </div>
    );
  }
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
