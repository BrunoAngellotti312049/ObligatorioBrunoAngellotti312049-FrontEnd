export default function GraficoDonut() {
  return (
    <section className="card section-chart">
      <h2 className="section-title">Audience Rating</h2>
      <div className="donut-wrapper">
        <div
          className="donut"
          style={{
            background: 'conic-gradient(#4f46e5 0% 62%, #a5b4fc 62% 100%)',
          }}
        >
          <div className="donut-hole">
            <span className="donut-label">62%</span>
            <span className="donut-sublabel">12+</span>
          </div>
        </div>
        <ul className="donut-legend">
          <li>
            <span
              className="legend-dot"
              style={{ background: '#4f46e5' }}
            ></span>{' '}
            12+ rated (62%)
          </li>
          <li>
            <span
              className="legend-dot"
              style={{ background: '#a5b4fc' }}
            ></span>{' '}
            General audience (38%)
          </li>
        </ul>
      </div>
    </section>
  );
}
