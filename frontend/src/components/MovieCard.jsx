import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-4 hover:scale-105 transition">
      <img src={movie.poster} alt={movie.title} className="rounded-md" />
      <h3 className="text-xl font-bold mt-2">{movie.title}</h3>
      <p className="text-gray-600">{movie.genre}</p>
      <p className="text-yellow-500">⭐ {movie.avgRating.toFixed(1)}</p>
      <Link to={`/movie/${movie._id}`} className="text-blue-600 underline">
        View Details
      </Link>
    </div>
  );
}

export default MovieCard;
