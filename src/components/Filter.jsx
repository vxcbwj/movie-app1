import { useState } from "react";

export default function Filter({ onFilter }) {
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState("");

  const handleFilter = () => {
    onFilter({ title, rating });
  };

  return (
    <div className="card bg-base-200 shadow-md p-4 flex gap-4 items-center">
      <input
        type="text"
        placeholder="Search by title..."
        className="input input-bordered w-1/2"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          handleFilter();
        }}
      />

      <input
        type="number"
        placeholder="Min rating"
        className="input input-bordered w-32"
        value={rating}
        onChange={(e) => {
          setRating(e.target.value);
          handleFilter();
        }}
        min="0"
        max="10"
      />
    </div>
  );
}
