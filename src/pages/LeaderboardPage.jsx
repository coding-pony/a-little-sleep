function LeaderboardPage({ enabled, rankings, weeklyReport, onLike }) {
  const selfEntry = rankings.find((item) => item.id === "self");
  const selfRank = selfEntry ? rankings.findIndex((item) => item.id === "self") + 1 : null;

  return (
    <section className="tab-panel active">
      <div className="leaderboard-grid">
        <section className="glass-card panel-card">
          <div className="card-header">
            <div>
              <p className="eyebrow">Leaderboard</p>
              <h3>今日瞌睡次数榜</h3>
            </div>
            <span className="header-badge">{enabled ? "已开启" : "默认关闭"}</span>
          </div>

          <div className="leaderboard-summary">
            {!enabled ? (
              <article className="summary-card">
                <div className="summary-meta">
                  <strong>你当前未参与排行榜</strong>
                  <span className="self-rank">隐私优先</span>
                </div>
                <p>默认关闭是为了避免暴露具体作息规律。开启后只展示统计结果，不展示具体瞌睡时间点。</p>
              </article>
            ) : (
              <article className="summary-card">
                <div className="summary-meta">
                  <strong>你已加入今日排行榜</strong>
                  <span className="self-rank">{selfRank ? `当前第 ${selfRank} 名` : "等待入榜"}</span>
                </div>
                <p>当前只展示统计数据，不展示具体时间点。你自己的榜单项会高亮显示并禁止自点赞。</p>
              </article>
            )}
          </div>

          <div className="ranking-list">
            {!enabled && (
              <article className="ranking-item">
                <div className="ranking-head">
                  <strong>排行榜未开启</strong>
                  <span className="header-badge">保护具体时间点隐私</span>
                </div>
                <p>当前仍可浏览演示榜单样式，但不会把你的数据写入排名。打开左侧开关后，才会参与今日 / 本周统计。</p>
              </article>
            )}

            {(enabled ? rankings : rankings.slice(0, 3)).map((item, index) => {
              const isSelf = item.id === "self";
              const displayName = enabled ? item.displayName || item.name : item.maskedName;
              return (
                <article className={`ranking-item${isSelf && enabled ? " is-self" : ""}`} key={item.id}>
                  <div className="ranking-head">
                    <div className="ranking-head">
                      <span className="ranking-rank">{index + 1}</span>
                      <div>
                        <div className="ranking-head">
                          <strong>{displayName}</strong>
                          {isSelf && enabled && <span className="self-badge">我</span>}
                        </div>
                        <p>{item.tagline}</p>
                      </div>
                    </div>
                    <span className="ranking-score">{item.score} 次</span>
                  </div>
                  <div className="record-actions">
                    <p>{item.summary}</p>
                    <button
                      className="mini-btn"
                      disabled={!enabled || isSelf}
                      onClick={() => onLike(item.id)}
                      type="button"
                    >
                      {!enabled ? "演示" : isSelf ? "你自己" : `点赞 ${item.likes}`}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="glass-card panel-card">
          <div className="card-header">
            <div>
              <p className="eyebrow">Weekly Report</p>
              <h3>你的周报摘要</h3>
            </div>
          </div>
          <div className="report-grid">
            {weeklyReport.map((item) => (
              <article className="report-card" key={item.label}>
                <h4>{item.label}</h4>
                <p>{item.value}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}

export default LeaderboardPage;
