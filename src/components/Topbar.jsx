function Topbar({ activeTab, onSeed, onCreate }) {
  const titleByTab = {
    dashboard: "今日概览",
    charts: "图表分析",
    leaderboard: "排行榜",
    devices: "设备接入",
  };

  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Daily Sleepiness Intelligence</p>
        <h2>{titleByTab[activeTab]}</h2>
      </div>
      <div className="topbar-actions">
        <button className="secondary-btn" onClick={onSeed} type="button">
          生成演示数据
        </button>
        <button className="primary-btn" onClick={onCreate} type="button">
          新增记录
        </button>
      </div>
    </header>
  );
}

export default Topbar;
