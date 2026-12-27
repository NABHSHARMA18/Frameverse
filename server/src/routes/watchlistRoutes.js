import { Router } from "express";
import Watchlist from "../models/Watchlist.js";
import { movies } from "../data/movies.js";

const router = Router();

router.get("/:user", async (req, res, next) => {
  try {
    const saved = await Watchlist.find({ user: req.params.user.toLowerCase() });
    res.json(saved.map(item => movies.find(movie => movie.id === item.movieId)).filter(Boolean));
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const { user, movieId } = req.body;
    if (!user?.trim() || !movies.some(movie => movie.id === movieId)) return res.status(400).json({ message: "A valid name and movie are required." });
    const item = await Watchlist.findOneAndUpdate(
      { user: user.trim().toLowerCase(), movieId },
      { user: user.trim().toLowerCase(), movieId },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.status(201).json(item);
  } catch (error) { next(error); }
});

router.delete("/", async (req, res, next) => {
  try {
    const { user, movieId } = req.body;
    await Watchlist.findOneAndDelete({ user: String(user).toLowerCase(), movieId });
    res.json({ message: "Removed from watchlist" });
  } catch (error) { next(error); }
});

export default router;
