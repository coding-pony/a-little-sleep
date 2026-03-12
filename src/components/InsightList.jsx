function InsightList({ insights }) {
  return (
    <section className="glass-card panel-card">
      <div className="card-header">
        <div>
          <p className="eyebrow">Daily Insights</p>
          <h3>识别摘要</h3>
        </div>
      </div>
      <div className="insight-list">
        {insights.map((item) => (
          <article className="insight-item" key={item.title}>
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default InsightList;
