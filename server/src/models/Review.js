import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  movieId: { type: String, required: true, index: true },
  author: { type: String, required: true, trim: true, maxlength: 40 },
  rating: { type: Number, required: true, min: 1, max: 5 },
  text: { type: String, required: true, trim: true, maxlength: 600 }
}, { timestamps: true });

export default mongoose.model("Review", reviewSchema);
