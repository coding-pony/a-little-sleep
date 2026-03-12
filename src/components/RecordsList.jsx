import { INTENSITY_META } from "../data/seeds";
import { formatDate, timeHM } from "../lib/date";

function RecordsList({ records, onEdit, onDelete }) {
  const sortedRecords = records
    .slice()
    .sort((left, right) => new Date(right.startTime) - new Date(left.startTime));

  return (
    <section className="glass-card panel-card">
      <div className="card-header">
        <div>
          <p className="eyebrow">Records</p>
          <h3>瞌睡记录</h3>
        </div>
        <span className="header-badge">支持编辑 / 删除 / 手动补录</span>
      </div>

      <div className="record-list">
        {!sortedRecords.length && <p className="device-copy">还没有记录，点击右上角“新增记录”开始。</p>}
        {sortedRecords.map((record) => {
          const start = new Date(record.startTime);
          const end = new Date(record.endTime);

          return (
            <article className="record-item" key={record.id}>
              <div className="record-meta">
                <div>
                  <h4>
                    {formatDate(start)} {timeHM(start)} - {timeHM(end)}
                  </h4>
                  <p>{record.note || "未填写备注"}</p>
                </div>
                <div className="pill-set">
                  <span className="pill">{INTENSITY_META[record.intensity].label}</span>
                  <span className="pill">{record.durationMinutes} 分钟</span>
                  <span className="pill">{record.sceneTag}</span>
                  <span className="pill">{record.sourceMode === "manual" ? "手动" : "自动"}</span>
                </div>
              </div>
              <div className="record-actions">
                <p>恢复时间 {timeHM(new Date(record.recoveryTime || record.endTime))}</p>
                <div className="pill-set">
                  <button className="mini-btn" onClick={() => onEdit(record)} type="button">
                    编辑
                  </button>
                  <button className="mini-btn danger" onClick={() => onDelete(record.id)} type="button">
                    删除
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default RecordsList;
