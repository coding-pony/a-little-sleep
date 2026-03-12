import BarChart from "../components/charts/BarChart";
import DonutChart from "../components/charts/DonutChart";
import LineChart from "../components/charts/LineChart";

function ChartsPage({ weeklyBarData, intensityData, durationTrendData, onShowTooltip }) {
  return (
    <section className="tab-panel active">
      <div className="chart-grid">
        <section className="glass-card panel-card">
          <div className="card-header">
            <div>
              <p className="eyebrow">Bar Chart</p>
              <h3>近 7 天瞌睡次数</h3>
            </div>
            <span className="header-badge">点击柱体查看详情</span>
          </div>
          <div className="chart-host">
            <BarChart data={weeklyBarData} onShowTooltip={onShowTooltip} />
          </div>
        </section>

        <section className="glass-card panel-card">
          <div className="card-header">
            <div>
              <p className="eyebrow">Donut Chart</p>
              <h3>瞌睡强度占比</h3>
            </div>
            <span className="header-badge">轻 / 中 / 深度</span>
          </div>
          <DonutChart data={intensityData} onShowTooltip={onShowTooltip} />
        </section>

        <section className="glass-card panel-card chart-wide">
          <div className="card-header">
            <div>
              <p className="eyebrow">Line Chart</p>
              <h3>月度平均时长走势</h3>
            </div>
            <span className="header-badge">近 14 天趋势</span>
          </div>
          <div className="chart-host">
            <LineChart data={durationTrendData} onShowTooltip={onShowTooltip} />
          </div>
        </section>
      </div>
    </section>
  );
}

export default ChartsPage;
