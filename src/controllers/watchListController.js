import { db } from "../prisma/db.ts";

const addToWatchList = async (req, res) => {
  const { movieId, status, rating, notes, userId } = req.body;

  // Verify movie existence
  const movie = await db.orm.public.Movie.where({ id: movieId }).first();

  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  // Check if already added to the watch list
  const existingInWatchList = await db.orm.public.WatchListItem.where({
    userId,
    movieId,
  }).first();

  if (existingInWatchList) {
    return res.status(400).json({ error: "Movie already in watch list" });
  }

  const watchListItem = await db.orm.public.WatchListItem.create({
    userId,
    movieId,
    status: status || "TO_WATCH",
    rating,
    notes,
  });

  res.status(201).json({
    status: "success",
    data: {
      watchListItem,
    },
  });
};

export { addToWatchList };
