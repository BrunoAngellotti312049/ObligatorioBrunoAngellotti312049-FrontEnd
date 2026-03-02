import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { useSelector } from 'react-redux';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const GraficoBarras = () => {
  const peliculas = useSelector((state) => state.movies.movies);
  const categorias = useSelector((state) => state.categories.categories);

  const conteo = {};
  peliculas.forEach((p) => {
    conteo[p.idCategoria] = (conteo[p.idCategoria] || 0) + 1;
  });

  const categoriasConPeliculas = categorias.filter((c) => conteo[c.id] > 0);

  const data = {
    labels: categoriasConPeliculas.map((c) => `${c.emoji} ${c.nombre}`),
    datasets: [
      {
        label: 'Películas',
        data: categoriasConPeliculas.map((c) => conteo[c.id]),
        backgroundColor: 'rgba(79, 70, 229, 0.2)',
        borderColor: 'rgba(79, 70, 229, 1)',
        borderWidth: 1,
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 },
      },
    },
  };

  return (
    <section className="card section-chart">
      <h2 className="section-title">Películas por categoría</h2>
      {categoriasConPeliculas.length === 0 ? (
        <p className="list-empty">Aún no hay películas.</p>
      ) : (
        <div className="chart-container">
          <Bar data={data} options={options} />
        </div>
      )}
    </section>
  );
};

export default GraficoBarras;
