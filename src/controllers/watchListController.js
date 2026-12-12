import { db } from "../prisma/db.ts";

const addToWatchList = async (req, res) => {
  const { movieId, status, rating, notes } = req.body;

  // Verify movie existence
  const movie = await db.orm.public.Movie.where({ id: movieId }).first();

  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  // Check if already added to the watch list
  const existingInWatchList = await db.orm.public.WatchListItem.where({
    userId: req.user.id,
    movieId,
  }).first();

  if (existingInWatchList) {
    return res.status(400).json({ error: "Movie already in watch list" });
  }

  const watchListItem = await db.orm.public.WatchListItem.create({
    userId: req.user.id,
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

const deleteFromWatchList = async (req, res) => {
  const watchListItem = await db.orm.public.WatchListItem.where({
    id: req.params.id,
  }).first();

  if (!watchListItem) {
    return res.status(404).json({ error: "Watch list item not found" });
  }

  // Ensure only the owner of the watch list item can delete it
  if (watchListItem.userId !== req.user.id) {
    return res
      .status(403)
      .json({ error: "Not authorized to delete this watch list item" });
  }

  await db.orm.public.WatchListItem.where({
    id: req.params.id,
  }).delete();

  res.status(200).json({
    status: "success",
    data: {
      watchListItem,
    },
  });
};

const updateWatchListItem = async (req, res) => {
  const { status, rating, notes } = req.body;

  const watchListItem = await db.orm.public.WatchListItem.where({
    id: req.params.id,
  }).first();

  if (!watchListItem) {
    return res.status(404).json({ error: "Watch list item not found" });
  }

  // Ensure only the owner of the watch list item can update it
  if (watchListItem.userId !== req.user.id) {
    return res
      .status(403)
      .json({ error: "Not authorized to update this watch list item" });
  }

  const updateData = {};
  if (status !== undefined) updateData.status = status.toUpperCase();
  if (rating !== undefined) updateData.rating = rating;
  if (notes !== undefined) updateData.notes = notes;
  const updatedWatchListItem = await db.orm.public.WatchListItem.where({
    id: req.params.id,
  }).update(updateData);

  res.status(200).json({
    status: "success",
    data: {
      watchListItem: updatedWatchListItem,
    },
  });
};

export { addToWatchList, deleteFromWatchList, updateWatchListItem };
