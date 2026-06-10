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
    boookmarkPoll
} from "../controllers/pollController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", protect, createPoll);
router.get("/getAllPolls", protect, getAllPolls);

router.get("/votedPolls", protect, getVotedPolls);
router.get("/bookmarked", protect, getBookmarkedPolls);

router.post("/:id/bookmark", protect, boookmarkPoll);

router.get("/:id", protect, getPollById);

router.post("/:id/vote", protect, voteOnPoll);
router.patch("/:id/close", protect, closePoll);
router.delete("/:id", protect, deletePoll);

export default router;