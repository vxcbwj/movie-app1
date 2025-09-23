import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovie from "./components/AddMovie";
import MovieDescription from "./components/MovieDescription";

const initialMovies = [
  {
    id: 1,
    title: "Inception",
    description: "A mind-bending thriller where dreams are real.",
    posterURL: "/images/inception.jpg",
    rating: 5,
    trailer: "https://www.youtube.com/embed/YoHD9XEInc0",
  },
  {
    id: 2,
    title: "Interstellar",
    description: "A journey beyond the stars in search of a new home.",
    posterURL: "/images/interstellar.jpg",
    rating: 4,
    trailer: "https://www.youtube.com/embed/zSWdZVtXT7E",
  },
];

function App() {
  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem("movies");
    return saved ? JSON.parse(saved) : initialMovies;
  });

  const [filters, setFilters] = useState({ title: "", rating: 0 });

  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  const handleAddMovie = (movie) => {
    const movieWithId = { id: Date.now() + Math.random(), ...movie };
    setMovies((prev) => [movieWithId, ...prev]);
  };

  const handleFilterChange = ({ title = "", rating = 0 }) => {
    setFilters({ title: title || "", rating: Number(rating) || 0 });
  };

  const filteredMovies = movies.filter((m) => {
    const matchesTitle = m.title
      .toLowerCase()
      .includes(filters.title.toLowerCase());
    const meetsRating = m.rating >= (Number(filters.rating) || 0);
    return matchesTitle && meetsRating;
  });

  return (
    <div className="min-h-screen bg-base-100 text-base-content p-6">
      <h1 className="text-4xl font-extrabold mb-8 text-center">My Movie App</h1>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <div className="mb-6">
                <Filter onFilter={handleFilterChange} />
              </div>
              <div className="mb-6">
                <AddMovie onAdd={handleAddMovie} />
              </div>
              <MovieList movies={filteredMovies} />
            </>
          }
        />

        <Route
          path="/movies/:id"
          element={<MovieDescription movies={movies} />}
        />
      </Routes>
    </div>
  );
}

export default App;
