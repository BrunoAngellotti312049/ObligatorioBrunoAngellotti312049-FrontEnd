import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { useSelector } from 'react-redux';

ChartJS.register(ArcElement, Tooltip, Legend);

const GraficoDonut = () => {
  const peliculas = useSelector((state) => state.movies.movies);
  const categorias = useSelector((state) => state.categories.categories);

  const total = peliculas.length;

  const mayores12 = peliculas.filter((p) => {
    const cat = categorias.find((c) => c.id === p.idCategoria);
    return cat && cat.edad_requerida > 0;
  }).length;

  const pct12 = total === 0 ? 0 : Math.round((mayores12 / total) * 100);
  const pctGeneral = 100 - pct12;

  const data = {
    labels: ['Mayores de 12', 'Público general'],
    datasets: [
      {
        label: '# de películas',
        data: [pct12, pctGeneral],
        backgroundColor: ['rgba(79, 70, 229, 0.2)', 'rgba(165, 180, 252, 0.2)'],
        borderColor: ['rgba(79, 70, 229, 1)', 'rgba(165, 180, 252, 1)'],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
    },
  };

  return (
    <section className="card section-chart">
      <h2 className="section-title">Clasificación de audiencia</h2>
      {total === 0 ? (
        <p className="list-empty">Aún no hay películas.</p>
      ) : (
        <div className="chart-container">
          <Doughnut data={data} options={options} />
        </div>
      )}
    </section>
  );
};

export default GraficoDonut;
