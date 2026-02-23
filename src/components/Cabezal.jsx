export default function Cabezal({ subtitulo }) {
  return (
    <div className="card-header">
      <span className="app-logo">🎬</span>
      <h1 className="app-title">CineLog</h1>
      <p className="app-subtitle">{subtitulo}</p>
    </div>
  );
}
