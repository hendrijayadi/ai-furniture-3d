"use client";
/* eslint-disable @next/next/no-img-element */
import dynamic from "next/dynamic";
import type { ViewportProps } from "./Viewport";

export type { ViewportApi, ViewportProps, Xform, EnvName, Mood, Unit } from "./Viewport";
export { defaults, variationsFor, paramsForImg, PRODUCT_PARAMS, KIND_LABEL, KIND_PARTS, PART_LABEL, PART_SLOT, BASE_SIZE, slotFor } from "./models";
export type { Params, Kind, LegStyle } from "./models";

function Loading() {
  return <div className="row center" style={{ position: "absolute", inset: 0 }}><span className="spinner" /></div>;
}

export const Viewport3D = dynamic<ViewportProps>(() => import("./Viewport"), { ssr: false, loading: Loading });
