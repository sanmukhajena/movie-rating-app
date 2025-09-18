import React from "react";
import "./App.css";

const Home = () => {
  // Mock movie data (later replace with backend fetch)
  const movies = [
    {
      id: 1,
      title: "Inception",
      description:
        "A mind-bending sci-fi thriller directed by Christopher Nolan.",
      rating: 4.8,
      image: "https://m.media-amazon.com/images/I/51s+u3OSfLL._AC_.jpg",
    },
    {
      id: 2,
      title: "The Dark Knight",
      description: "Batman vs Joker in Gotham.",
      rating: 4.9,
      image: "https://m.media-amazon.com/images/I/71pTzOLhW-L._AC_SL1024_.jpg",
    },
    {
      id: 3,
      title: "Interstellar",
      description: "Exploring space and time beyond imagination.",
      rating: 4.7,
      image: "https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SL1500_.jpg",
    },
  ];

  return (
    <div>
      <h1>🎥 Movie Collection</h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <div key={movie.id} className="movie-card">
            <img src={movie.image} alt={movie.title} />
            <h2>{movie.title}</h2>
            <p>{movie.description}</p>
            <div className="rating">⭐ {movie.rating}</div>
          </div>
        ))}
      </div>
    </div>
  );
};


export default Home;
