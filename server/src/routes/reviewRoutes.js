import { Router } from "express";
import Review from "../models/Review.js";
import { movies } from "../data/movies.js";

const router = Router();

router.get("/:movieId", async (req, res, next) => {
  try {
    const reviews = await Review.find({ movieId: req.params.movieId }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const { movieId, author, rating, text } = req.body;
    if (!movies.some(movie => movie.id === movieId)) return res.status(404).json({ message: "Movie not found" });
    if (!author?.trim() || !text?.trim() || !Number.isInteger(Number(rating)) || Number(rating) < 1 || Number(rating) > 5) {
      return res.status(400).json({ message: "Please provide your name, a review, and a rating from 1 to 5." });
    }
    const review = await Review.create({ movieId, author: author.trim(), rating: Number(rating), text: text.trim() });
    res.status(201).json(review);
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) return res.status(404).json({ message: "Review not found" });
    res.json({ message: "Review deleted" });
  } catch (error) { next(error); }
});

export default router;
