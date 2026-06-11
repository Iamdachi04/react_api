export default function MovieCard({ movie }) {
  const img =  `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  return (
    <div className="card">
      <img src={img} alt={movie.title} />
      <div className="card-body">
        <h3>{movie.title}</h3>
        <span className="rating">Rate: {movie.vote_average.toFixed(1)}</span>
        <p>{movie.overview?.slice(0, 120)}...</p>
        <span className="year">{movie.release_date?.slice(0, 4)}</span>
      </div>
    </div>
  );
}