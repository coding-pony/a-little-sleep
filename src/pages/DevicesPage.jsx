function DevicesPage() {
  return (
    <section className="tab-panel active">
      <div className="device-grid">
        <article className="glass-card panel-card">
          <div className="card-header">
            <div>
              <p className="eyebrow">iOS</p>
              <h3>HealthKit</h3>
            </div>
            <span className="status-dot ready">规划中</span>
          </div>
          <ul className="meta-list">
            <li>睡眠阶段读取</li>
            <li>心率 / HRV 数据</li>
            <li>与手动补录融合</li>
          </ul>
        </article>

        <article className="glass-card panel-card">
          <div className="card-header">
            <div>
              <p className="eyebrow">Android</p>
              <h3>Health Connect</h3>
            </div>
            <span className="status-dot ready">规划中</span>
          </div>
          <ul className="meta-list">
            <li>统一健康数据入口</li>
            <li>活动 / 静止行为识别</li>
            <li>同步策略与缓存队列</li>
          </ul>
        </article>

        <article className="glass-card panel-card">
          <div className="card-header">
            <div>
              <p className="eyebrow">Detection Engine</p>
              <h3>判定说明</h3>
            </div>
            <span className="status-dot">启发式</span>
          </div>
          <p className="device-copy">
            当前 React 正式版仍用启发式规则模拟自动识别：心率下降、HRV 变化、体动减少与静止时长越明显，越容易被判为中度或深度瞌睡。
          </p>
        </article>
      </div>
    </section>
  );
}

export default DevicesPage;
