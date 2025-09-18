import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  title: String,
  genre: String,
  poster: String,
  description: String,
  avgRating: { type: Number, default: 0 },
});

export default mongoose.model("Movie", movieSchema);
