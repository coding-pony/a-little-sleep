import { INTENSITY_META } from "../data/seeds";
import { timeHM } from "../lib/date";
import { getTimelineTooltip } from "../lib/metrics";

function Timeline({ records, onShowTooltip }) {
  const orderedRecords = records
    .slice()
    .sort((left, right) => new Date(left.startTime) - new Date(right.startTime));

  return (
    <section className="glass-card panel-card">
      <div className="card-header">
        <div>
          <p className="eyebrow">Timeline</p>
          <h3>今日瞌睡分布</h3>
        </div>
        <span className="header-badge">{records.length ? `${records.length} 段困意` : "暂无数据"}</span>
      </div>
      <div className="timeline-wrap">
        <div className="timeline-hours">
          {Array.from({ length: 12 }, (_, index) => (
            <span key={index}>{`${String(index * 2).padStart(2, "0")}:00`}</span>
          ))}
        </div>
        <div className="timeline-track">
          {Array.from({ length: 12 }, (_, index) => (
            <div key={index} className="timeline-grid-line" style={{ left: `${(index / 12) * 100}%` }} />
          ))}
          {!orderedRecords.length && (
            <p className="device-copy">今天还没有记录，先手动补录一次看看统计如何变化。</p>
          )}
          {orderedRecords.map((record, index) => {
            const start = new Date(record.startTime);
            const minutesFromMidnight = start.getHours() * 60 + start.getMinutes();
            const left = (minutesFromMidnight / (24 * 60)) * 100;
            const width = Math.max((record.durationMinutes / (24 * 60)) * 100, 3);

            return (
              <button
                key={record.id}
                className={`timeline-block ${record.intensity}`}
                onClick={() => onShowTooltip(getTimelineTooltip(record))}
                style={{
                  "--left": `${left}%`,
                  "--width": `${width}%`,
                  "--top": `${18 + (index % 3) * 40}px`,
                }}
                type="button"
              >
                {timeHM(start)} · {record.durationMinutes}m
              </button>
            );
          })}
        </div>
      </div>
      {Boolean(records.length) && (
        <div className="pill-set">
          {Object.entries(INTENSITY_META).map(([key, meta]) => (
            <span className="pill" key={key}>
              {meta.label}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}

export default Timeline;
