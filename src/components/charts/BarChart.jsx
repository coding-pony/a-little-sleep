import { WEEK_LABELS } from "../../data/seeds";
import { formatDate } from "../../lib/date";

function BarChart({ data, onShowTooltip }) {
  const width = 420;
  const height = 240;
  const bottom = 188;
  const max = Math.max(1, ...data.map((item) => item.value));
  const barWidth = 38;
  const gap = 18;
  const startX = 36;

  return (
    <svg aria-label="近7天瞌睡次数图" role="img" viewBox={`0 0 ${width} ${height}`}>
      <line
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1"
        x1="24"
        x2={width - 18}
        y1={bottom}
        y2={bottom}
      />
      {data.map((item, index) => {
        const x = startX + index * (barWidth + gap);
        const barHeight = (item.value / max) * 118;
        const y = bottom - barHeight;
        return (
          <g
            className="chart-bar"
            data-tip={`${formatDate(item.date)} · ${item.value} 次`}
            key={formatDate(item.date)}
            onClick={() => onShowTooltip(`${formatDate(item.date)} · ${item.value} 次`)}
            role="button"
            tabIndex={0}
          >
            <defs>
              <linearGradient id={`barGradient-${index}`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#9b7bf2" />
                <stop offset="100%" stopColor="#4e84ff" />
              </linearGradient>
            </defs>
            <rect fill={`url(#barGradient-${index})`} height={barHeight} rx="14" width={barWidth} x={x} y={y} />
            <text fill="currentColor" fontSize="12" textAnchor="middle" x={x + barWidth / 2} y={bottom + 24}>
              {WEEK_LABELS[item.date.getDay()]}
            </text>
            <text fill="currentColor" fontSize="12" textAnchor="middle" x={x + barWidth / 2} y={y - 10}>
              {item.value}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default BarChart;
