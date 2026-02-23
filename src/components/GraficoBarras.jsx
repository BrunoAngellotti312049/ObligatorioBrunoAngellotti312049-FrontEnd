export default function GraficoBarras() {
  return (
    <section className="card section-chart">
      <h2 className="section-title">Movies by Category</h2>
      <div className="bar-chart">
        <div className="bar-group">
          <div className="bar" style={{ height: '80%' }}>
            <span className="bar-value">4</span>
          </div>
          <span className="bar-label">💥 Action</span>
        </div>
        <div className="bar-group">
          <div className="bar" style={{ height: '40%' }}>
            <span className="bar-value">2</span>
          </div>
          <span className="bar-label">😂 Comedy</span>
        </div>
        <div className="bar-group">
          <div className="bar" style={{ height: '20%' }}>
            <span className="bar-value">1</span>
          </div>
          <span className="bar-label">😢 Drama</span>
        </div>
        <div className="bar-group">
          <div className="bar" style={{ height: '20%' }}>
            <span className="bar-value">1</span>
          </div>
          <span className="bar-label">🚀 Sci-Fi</span>
        </div>
      </div>
    </section>
  );
}
