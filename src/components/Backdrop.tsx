export function Backdrop({ focus = "center" }: { focus?: "center" | "right" }) {
  return (
    <div className={`backdrop ${focus === "right" ? "right" : ""}`} aria-hidden>
      <div className="spot" />
      <div className="grid" />
      <div className="vignette" />
    </div>
  );
}
