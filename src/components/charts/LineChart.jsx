function LineChart({ data, onShowTooltip }) {
  const width = 640;
  const height = 260;
  const left = 28;
  const right = width - 20;
  const top = 24;
  const bottom = height - 38;
  const max = Math.max(20, ...data.map((item) => item.value));
  const stepX = (right - left) / (data.length - 1 || 1);

  const points = data.map((item, index) => ({
    ...item,
    x: left + index * stepX,
    y: bottom - (item.value / max) * (bottom - top),
  }));

  const path = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
    .join(" ");

  return (
    <svg aria-label="月度平均时长走势" role="img" viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <linearGradient id="lineGradient" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#59c6ff" />
          <stop offset="100%" stopColor="#9b7bf2" />
        </linearGradient>
      </defs>
      <line stroke="rgba(255,255,255,0.16)" x1={left} x2={right} y1={bottom} y2={bottom} />
      <path d={path} fill="none" stroke="url(#lineGradient)" strokeLinecap="round" strokeWidth="4" />
      {points.map((point) => {
        const label = `${point.date.getMonth() + 1} 月 ${point.date.getDate()} 日 · 平均 ${point.value} 分钟`;
        return (
          <g
            className="chart-point"
            data-tip={label}
            key={label}
            onClick={() => onShowTooltip(label)}
            role="button"
            tabIndex={0}
          >
            <circle cx={point.x} cy={point.y} fill="#f5f3ff" r="6" />
            <circle cx={point.x} cy={point.y} fill="rgba(124,92,191,0.18)" r="11" />
          </g>
        );
      })}
      {points
        .filter((_, index) => index % 2 === 0)
        .map((point) => (
          <text fill="currentColor" fontSize="12" key={`${point.x}-${point.y}`} textAnchor="middle" x={point.x} y={bottom + 20}>
            {point.date.getMonth() + 1}/{point.date.getDate()}
          </text>
        ))}
    </svg>
  );
}

export default LineChart;
