import { useState } from "react";

export default function AddMovie({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [rating, setRating] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !description || !posterURL || !rating) {
      alert("Please fill in all fields");
      return;
    }

    const newMovie = {
      title,
      description,
      posterURL,
      rating: Number(rating),
    };

    onAdd(newMovie);
    setTitle("");
    setDescription("");
    setPosterURL("");
    setRating("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-base-200 rounded-lg space-y-4"
    >
      <input
        type="text"
        placeholder="Movie Title"
        className="input input-bordered w-full"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        className="textarea textarea-bordered w-full"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="text"
        placeholder="Poster URL"
        className="input input-bordered w-full"
        value={posterURL}
        onChange={(e) => setPosterURL(e.target.value)}
      />

      <input
        type="number"
        placeholder="Rating (0–10)"
        className="input input-bordered w-full"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        min="0"
        max="10"
      />

      <button type="submit" className="btn btn-primary w-full">
        Add Movie
      </button>
    </form>
  );
}
