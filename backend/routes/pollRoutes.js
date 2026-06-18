import express from "express";

import {
    createPoll,
    getAllPolls,
    getPollById,
    voteOnPoll,
    closePoll,
    deletePoll,
    getVotedPolls,
    getBookmarkedPolls,
    bookmarkPoll,
} from "../controllers/pollController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create Poll
router.post("/create", protect, createPoll);

// Get All Polls
router.get("/getAllPolls", protect, getAllPolls);

// User Voted Polls
router.get("/votedPolls", protect, getVotedPolls);

// User Bookmarked Polls
router.get("/bookmarked", protect, getBookmarkedPolls);

// Bookmark / Unbookmark Poll
router.post("/:id/bookmark", protect, bookmarkPoll);

// Get Single Poll
router.get("/:id", protect, getPollById);

// Vote on Poll
router.post("/:id/vote", protect, voteOnPoll);

// Close Poll
router.patch("/:id/close", protect, closePoll);

// Delete Poll
router.delete("/:id", protect, deletePoll);

export default router;