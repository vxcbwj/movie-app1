import { useParams, Link } from "react-router-dom";

export default function MovieDescription({ movies }) {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) return <h2>Movie not found</h2>;

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-4">{movie.title}</h2>
      <p className="mb-4">{movie.description}</p>

      <div className="aspect-video mb-6">
        <iframe
          width="100%"
          height="400"
          src={movie.trailer}
          title={movie.title}
          allowFullScreen
        ></iframe>
      </div>

      <Link to="/" className="btn btn-primary">
        ⬅ Back to Home
      </Link>
    </div>
  );
}
