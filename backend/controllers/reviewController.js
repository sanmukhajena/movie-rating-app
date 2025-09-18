import Review from "../models/Review.js";
import Movie from "../models/Movie.js";

export const addReview = async (req, res) => {
  try {
    const { movieId, rating, comment } = req.body;
    const review = await Review.create({
      movieId,
      userId: req.user,
      rating,
      comment,
    });

    // Update avgRating
    const reviews = await Review.find({ movieId });
    const avg = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
    await Movie.findByIdAndUpdate(movieId, { avgRating: avg });

    res.json(review);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

