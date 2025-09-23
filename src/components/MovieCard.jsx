import React from "react";
import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  const { id, title, description, posterURL, rating } = movie;

  return (
    <Link to={`/movies/${id}`}>
      <article className="card w-80 bg-base-100 shadow-xl cursor-pointer hover:shadow-2xl transition">
        <figure className="h-40 overflow-hidden">
          <img
            src={posterURL}
            alt={title}
            className="w-full h-64 object-cover rounded-lg"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{title}</h2>
          <p className="text-sm line-clamp-3">{description}</p>
          <div className="mt-2">
            <span className="badge">⭐ {rating}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
