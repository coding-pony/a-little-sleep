import { INTENSITY_META } from "../../data/seeds";

function DonutChart({ data, onShowTooltip }) {
  const total = Math.max(1, data.reduce((sum, item) => sum + item.value, 0));
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const segments = data.reduce((accumulator, item) => {
    const previousPortion = accumulator.cumulative;
    const portion = item.value / total;
    const segment = portion * circumference;
    const dashOffset = circumference * (1 - previousPortion);

    return {
      cumulative: previousPortion + portion,
      items: [...accumulator.items, { ...item, segment, dashOffset }],
    };
  }, { cumulative: 0, items: [] }).items;

  return (
    <div className="chart-host donut-host">
      <svg aria-label="强度占比图" role="img" viewBox="0 0 260 260">
        <circle cx="130" cy="130" fill="none" r={radius} stroke="rgba(255,255,255,0.08)" strokeWidth="24" />
        {segments.map((item) => {
          const label = `${INTENSITY_META[item.key].label} · ${item.value} 次`;

          return (
            <circle
              cx="130"
              cy="130"
              data-tip={label}
              fill="none"
              key={item.key}
              onClick={() => onShowTooltip(label)}
              r={radius}
              role="button"
              stroke={INTENSITY_META[item.key].color}
              strokeDasharray={`${item.segment} ${circumference - item.segment}`}
              strokeDashoffset={item.dashOffset}
              strokeLinecap="round"
              strokeWidth="24"
              tabIndex={0}
              transform="rotate(-90 130 130)"
            />
          );
        })}
      </svg>
      <div className="donut-center">
        总记录
        <br />
        {total}
      </div>
    </div>
  );
}

export default DonutChart;
