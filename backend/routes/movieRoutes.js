import express from "express";
import { getMovieById } from "../controllers/movieController.js";

const router = express.Router();

router.get("/:id", getMovieById);

export default router;
