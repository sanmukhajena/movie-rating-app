import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/movies/${id}`);
        const data = await res.json();
        setMovie(data);
      } catch (error) {
        console.error("Error fetching movie:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!movie) return <p className="text-center mt-10">Movie not found.</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{movie.title}</h1>
      <p className="text-gray-700 mb-2">{movie.description}</p>
      <p className="text-gray-600">Release Year: {movie.releaseYear}</p>
      <p className="text-gray-600">Genre: {movie.genre}</p>
      <p className="text-yellow-500 font-semibold">⭐ {movie.rating}</p>
    </div>
  );
};

export default MovieDetails;
