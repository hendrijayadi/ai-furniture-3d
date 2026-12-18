export function QR() {
  // decorative, deterministic QR-like code
  const n = 25;
  const cells: boolean[] = [];
  let s = 7;
  for (let i = 0; i < n * n; i++) { s = (s * 9301 + 49297) % 233280; cells.push(s / 233280 > 0.52); }
  const finder = (x: number, y: number) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  return (
    <div style={{ background: "#fff", padding: 10, borderRadius: 14 }}>
      <svg width="170" height="170" viewBox={`0 0 ${n} ${n}`} shapeRendering="crispEdges">
        {cells.map((c, i) => { const x = i % n, y = Math.floor(i / n); return !finder(x, y) && c ? <rect key={i} x={x} y={y} width="1" height="1" fill="#111" /> : null; })}
        {[[0, 0], [n - 7, 0], [0, n - 7]].map(([x, y]) => <g key={`${x}${y}`}><rect x={x} y={y} width="7" height="7" fill="#111" /><rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" /><rect x={x + 2} y={y + 2} width="3" height="3" fill="#111" /></g>)}
      </svg>
    </div>
  );
}
