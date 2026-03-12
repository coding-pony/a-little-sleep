import InsightList from "../components/InsightList";
import RecordsList from "../components/RecordsList";
import StatCard from "../components/StatCard";
import Timeline from "../components/Timeline";

function DashboardPage({
  heading,
  stats,
  insights,
  records,
  onShowTooltip,
  onEditRecord,
  onDeleteRecord,
}) {
  return (
    <section className="tab-panel active">
      <div className="hero-card glass-card">
        <div>
          <p className="eyebrow">Today Snapshot</p>
          <h3>{heading}</h3>
          <p className="hero-copy">用更轻量的方式记录白天困意，把零散的打盹片段整理成可理解的节律。</p>
        </div>
        <div className="hero-pill-group">
          <span className="hero-pill">MVP+</span>
          <span className="hero-pill">HealthKit</span>
          <span className="hero-pill">Health Connect</span>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard description="自动 + 手动记录" suffix="次" title="今日瞌睡次数" value={stats.todayCount} />
        <StatCard description="累计瞌睡时长" suffix=" 分钟" title="总时长" value={stats.todayDuration} />
        <StatCard description="最长困意片段" suffix=" 分钟" title="最长单次" value={stats.todayLongest} />
        <StatCard accent description="本日核心指标" suffix=" 秒" title="图表页使用时长" value={stats.chartSecondsToday} />
      </div>

      <div className="content-grid">
        <Timeline onShowTooltip={onShowTooltip} records={stats.todayRecords} />
        <InsightList insights={insights} />
      </div>

      <RecordsList onDelete={onDeleteRecord} onEdit={onEditRecord} records={records} />
    </section>
  );
}

export default DashboardPage;
