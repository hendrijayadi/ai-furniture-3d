/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

type Props = { img: string; title: string; meta?: string; href?: string; selected?: boolean; onClick?: () => void; badge?: React.ReactNode; square?: boolean; children?: React.ReactNode };

export function AssetCard({ img, title, meta, href, selected, onClick, badge, square, children }: Props) {
  const inner = (
    <>
      <div className={`media ${square ? "square" : ""}`}>
        <img src={img} alt={title} loading="lazy" />
        {badge && <div style={{ position: "absolute", top: 8, left: 8 }}>{badge}</div>}
      </div>
      <div className="col g2" style={{ padding: "0 4px" }}>
        <span className="label-sm t-primary truncate">{title}</span>
        {meta && <span className="para-xs t-secondary truncate">{meta}</span>}
        {children}
      </div>
    </>
  );
  const cls = `asset-card ${selected ? "selected" : ""}`;
  if (href) return <Link href={href} className={cls}>{inner}</Link>;
  if (onClick) return <button className={cls} onClick={onClick}>{inner}</button>;
  return <div className={cls}>{inner}</div>;
}
