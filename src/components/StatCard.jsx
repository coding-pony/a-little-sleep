import AnimatedNumber from "./AnimatedNumber";

function StatCard({ title, value, suffix, description, accent = false }) {
  return (
    <article className={`stat-card glass-card${accent ? " accent" : ""}`}>
      <p>{title}</p>
      <strong>
        <AnimatedNumber value={value} suffix={suffix} />
      </strong>
      <span>{description}</span>
    </article>
  );
}

export default StatCard;
