import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { setMovies } from "../store/moviesSlice.jsx"
import MovieCard from "../MovieCard.jsx"
import "../App.css"

const TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlYWRiNWVjZTljNzI5Y2RhNmYwY2I3MzgyMTBmNTgxNiIsIm5iZiI6MTc4MTE3MzU1Mi4zNzYsInN1YiI6IjZhMmE4ZDMwNTMyZmUzOTMxYzJmMDIyZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.UJ9dEyZEWZSftsWyyCIGhIg8fEVD-si90tk8ImhVw2A"


export default function HomePage() {
  const dispatch = useDispatch()
  const movies = useSelector((state) => state.movies.list)
  // initially happens , on the mounting phase , that is why theere is a [] here on the useeffect
  useEffect(() => {
    fetch("https://api.themoviedb.org/3/movie/popular", {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => dispatch(setMovies(data.results)))
  }, [])

  return (
    <div className="app">
      <header className="header">
        <h1>MovieDB</h1>
      </header>
      <main>
        <div className="grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </main>
    </div>
  )
}