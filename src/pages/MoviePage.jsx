import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import "../App.css"

export default function MoviePage() {
  const movie = useSelector((state) => state.movies.selectedMovie)
  const navigate = useNavigate()
  // what to do if the movies did not get fetched at mounting.
  if (!movie) return <p className="status">No movie selected.</p>

  const img = `https://image.tmdb.org/t/p/w500${movie.poster_path}`

  return (
    <div className="app">
      <button className="back-btn" onClick={() => navigate("/")}>← Back</button>
      <div className="movie-detail">
        <img src={img} alt={movie.title} />
        <div className="movie-info">
          <h1>{movie.title}</h1>
          <span className="rating">Rate: {movie.vote_average.toFixed(1)}</span>
          <p>{movie.overview}</p>
          <span className="year">Released: {movie.release_date}</span>
        </div>
      </div>
    </div>
  )
}