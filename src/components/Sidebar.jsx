function Sidebar({
  activeTab,
  onTabChange,
  settings,
  profileName,
  onToggleLeaderboard,
  onToggleAnonymous,
  onToggleTheme,
}) {
  const navItems = [
    { key: "dashboard", label: "今日概览" },
    { key: "charts", label: "图表分析" },
    { key: "leaderboard", label: "排行榜" },
    { key: "devices", label: "设备接入" },
  ];

  return (
    <aside className="sidebar glass-card">
      <div className="brand-block">
        <div className="brand-mark">Zz</div>
        <div>
          <p className="eyebrow">SleepLog</p>
          <h1>困意追踪器</h1>
        </div>
      </div>

      <div className="profile-card">
        <div className="avatar">{profileName.slice(0, 1)}</div>
        <div>
          <h2>{profileName}</h2>
          <p>
            {settings.profile.role} · 已规划 {settings.profile.source}
          </p>
        </div>
      </div>

      <nav className="nav-list" aria-label="主导航">
        {navItems.map((item) => (
          <button
            key={item.key}
            className={`nav-item${activeTab === item.key ? " active" : ""}`}
            onClick={() => onTabChange(item.key)}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </nav>

      <section className="sidebar-section">
        <p className="section-title">目标人群</p>
        <div className="chip-row">
          <span className="chip">学生</span>
          <span className="chip">上班族</span>
        </div>
      </section>

      <section className="sidebar-section">
        <p className="section-title">识别因子</p>
        <ul className="meta-list">
          <li>心率下降</li>
          <li>HRV 变化</li>
          <li>体动减少</li>
          <li>静止时长</li>
        </ul>
      </section>

      <section className="sidebar-section">
        <p className="section-title">隐私设置</p>
        <label className="toggle-row">
          <span>参与排行榜</span>
          <input checked={settings.leaderboardEnabled} onChange={onToggleLeaderboard} type="checkbox" />
        </label>
        <label className="toggle-row">
          <span>匿名展示</span>
          <input checked={settings.anonymousMode} onChange={onToggleAnonymous} type="checkbox" />
        </label>
        <label className="toggle-row">
          <span>浅色主题</span>
          <input checked={settings.theme === "light"} onChange={onToggleTheme} type="checkbox" />
        </label>
      </section>
    </aside>
  );
}

export default Sidebar;
