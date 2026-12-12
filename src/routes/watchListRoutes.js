import express from "express";
import { addToWatchList } from "../controllers/watchListController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { deleteFromWatchList } from "../controllers/watchListController.js";
import { updateWatchListItem } from "../controllers/watchListController.js";

const router = express.Router();

router.use(authMiddleware); // Apply authentication middleware to all routes in this router

router.post("/", addToWatchList);

router.put("/:id", updateWatchListItem); // Assuming you have an updateWatchListItem function in your controller

router.delete("/:id", deleteFromWatchList);

export default router;
