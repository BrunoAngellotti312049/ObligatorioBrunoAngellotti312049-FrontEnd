export default function TarjetaReporte({ titulo, emoji, etiqueta, valor }) {
  const sinDatos = !valor;
  return (
    <section className="card section-report">
      <h2 className="section-title">{titulo}</h2>
      {sinDatos ? (
        <p className="report-empty">Agregá películas para ver este dato.</p>
      ) : (
        <div className="report-content">
          <span className="report-emoji">{emoji}</span>
          <div>
            <p className="report-label">{etiqueta}</p>
            <p className="report-value">{valor}</p>
          </div>
        </div>
      )}
    </section>
  );
}
