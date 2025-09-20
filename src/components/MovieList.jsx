import MovieCard from "./MovieCard";

function MovieList({ movies }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {movies.map((m, index) => (
        <MovieCard key={index} movie={m} />
      ))}
    </div>
  );
}

export default MovieList;
