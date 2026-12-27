import { Router } from "express";
import { movies } from "../data/movies.js";

const router = Router();

router.get("/", (req, res) => {
  const { search = "", genre = "All" } = req.query;
  const normalized = String(search).toLowerCase();
  const result = movies.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(normalized) || movie.director.toLowerCase().includes(normalized);
    const matchesGenre = genre === "All" || movie.genre === genre;
    return matchesSearch && matchesGenre;
  });
  res.json(result);
});

router.get("/:id", (req, res) => {
  const movie = movies.find(item => item.id === req.params.id);
  if (!movie) return res.status(404).json({ message: "Movie not found" });
  res.json(movie);
});

export default router;
