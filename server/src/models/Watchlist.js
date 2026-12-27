import mongoose from "mongoose";

const watchlistSchema = new mongoose.Schema({
  user: { type: String, required: true, trim: true, lowercase: true },
  movieId: { type: String, required: true }
}, { timestamps: true });

watchlistSchema.index({ user: 1, movieId: 1 }, { unique: true });

export default mongoose.model("Watchlist", watchlistSchema);
