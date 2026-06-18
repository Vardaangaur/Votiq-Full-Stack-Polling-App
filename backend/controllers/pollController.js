import mongoose from "mongoose";
import Poll from "../models/Poll.js";
import User from "../models/User.js";

const toObjectId = (id) => new mongoose.Types.ObjectId(id);

// ================= CREATE POLL =================
export const createPoll = async (req, res) => {
    const { question, type, options } = req.body;
    const creatorId = req.user._id;

    if (!question || !type) {
        return res.status(400).json({ message: "question and type required" });
    }

    try {
        let processedOptions = [];

        switch (type) {
            case "single-choice":
            case "image-based":
                if (!options || options.length < 2) {
                    return res.status(400).json({ message: "At least 2 options required" });
                }

                processedOptions = options.map(opt => ({
                    optionText: opt,
                    votes: 0,
                }));
                break;

            case "rating":
                processedOptions = [1, 2, 3, 4, 5].map(num => ({
                    optionText: num.toString(),
                    votes: 0,
                }));
                break;

            case "yes/no":
                processedOptions = ["Yes", "No"].map(opt => ({
                    optionText: opt,
                    votes: 0,
                }));
                break;

            case "open-ended":
                processedOptions = [];
                break;

            default:
                return res.status(400).json({ message: "Invalid poll type" });
        }

        const newPoll = await Poll.create({
            question,
            type,
            options: processedOptions,
            creator: creatorId,
        });

        await User.findByIdAndUpdate(creatorId, {
            $inc: { totalPollsCreated: 1 }
        });

        return res.status(201).json(newPoll);

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
};



// ================= GET ALL POLLS =================
export const getAllPolls = async (req, res) => {
    const { type, creatorId, page = 1, limit = 10 } = req.query;
    const userId = req.user._id;

    const filter = {};
    if (type) filter.type = type;
    if (creatorId) filter.creator = creatorId;

    try {
        const pageNumber = Number(page);
        const pageSize = Number(limit);
        const skip = (pageNumber - 1) * pageSize;

        const polls = await Poll.find(filter)
            .populate("creator", "fullName username email profileImageUrl")
            .populate({
                path: "responses.voterId",
                select: "username profileImageUrl fullName"
            })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(pageSize);

        const updatedPolls = polls.map((poll) => {
            const userHasVoted = poll.voters?.some(v =>
                v.equals?.(userId) || String(v) === String(userId)
            );

            return {
                ...poll.toObject(),
                userHasVoted: !!userHasVoted
            };
        });

        const totalPolls = await Poll.countDocuments(filter);

        return res.status(200).json({
            polls: updatedPolls,
            currentPage: pageNumber,
            totalPages: Math.ceil(totalPolls / pageSize),
            totalPolls,
        });

    } catch (err) {
        return res.status(500).json({
            message: "error fetching polls",
            error: err.message
        });
    }
};

    // ================= GET VOTED POLLS =================
  export const getVotedPolls = async (req, res) => {
    const { page = 1, limit = 10 } = req.query;
    const userId = req.user._id;

    try {
        const pageNumber = Number(page);
        const pageSize = Number(limit);
        const skip = (pageNumber - 1) * pageSize;

        const polls = await Poll.find({
            voters: toObjectId(userId)
        })
            .populate("creator", "fullName username email profileImageUrl")
            .populate({
                path: "responses.voterId",
                select: "username profileImageUrl fullName"
            })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(pageSize);

        const updatedPolls = polls.map((poll) => ({
            ...poll.toObject(),
            userHasVoted: true
        }));

        const totalVotedPolls = await Poll.countDocuments({
            voters: toObjectId(userId)
        });

        return res.status(200).json({
            polls: updatedPolls,
            currentPage: pageNumber,
            totalPages: Math.ceil(totalVotedPolls / pageSize),
            totalVotedPolls
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error fetching voted polls",
            error: err.message
        });
    }
};



    // ================= GET POLL BY ID =================
    export const getPollById = async (req, res) => {
        const { id } = req.params;

        try {
            const poll = await Poll.findById(id)
                .populate("creator", "fullName username email").populate({
                    path: "responses.voterId",
                    select: "username profileImageUrl fullName"
                });

            if (!poll) {
                return res.status(404).json({ message: "Poll not found" });
            }

            return res.status(200).json(poll);

        } catch (err) {
            return res.status(500).json({
                message: "error fetching poll",
                error: err.message
            });
        }
    };



    // ================= VOTE ON POLL =================
 export const voteOnPoll = async (req, res) => {
    const { id } = req.params;
    const { optionIndex, responseText } = req.body;
    const voterId = req.user._id;

    try {
        const poll = await Poll.findById(id);

        if (!poll) return res.status(404).json({ message: "Poll not found" });
        if (poll.closed) return res.status(400).json({ message: "Poll is closed" });

        const alreadyVoted = poll.voters?.some(v =>
            v.equals?.(voterId) || String(v) === String(voterId)
        );

        if (alreadyVoted) {
            return res.status(400).json({ message: "User already voted" });
        }

        if (poll.type === "open-ended") {
            if (!responseText?.trim()) {
                return res.status(400).json({ message: "Response required" });
            }

            poll.responses.push({ voterId, responseText });
        } else {
            if (
                optionIndex === undefined ||
                optionIndex < 0 ||
                optionIndex >= poll.options.length
            ) {
                return res.status(400).json({ message: "Invalid option" });
            }

            poll.options[optionIndex].votes += 1;
        }

        poll.voters.push(toObjectId(voterId));

        await poll.save();

        return res.status(200).json({ success: true });

    } catch (err) {
        return res.status(500).json({
            message: "Error voting",
            error: err.message
        });
    }
};




    // ================= CLOSE POLL =================
    export const closePoll = async (req, res) => {
        const { id } = req.params;
        const userId = req.user._id;

        try {
            const poll = await Poll.findById(id);

            if (!poll) {
                return res.status(404).json({ message: "Poll not found" });
            }

            if (poll.creator.toString() !== userId.toString()) {
                return res.status(403).json({
                    message: "Not authorized to close this poll"
                });
            }

            poll.closed = true;
            await poll.save();

            return res.status(200).json({
                message: "poll closed successfully",
                poll
            });

        } catch (err) {
            return res.status(500).json({
                message: "error closing poll",
                error: err.message
            });
        }
    };


    export const bookmarkPoll = async (req, res) => {
        const { id } = req.params;
        const userId = req.user._id;

        try {
            const user = await User.findById(userId);

            if (!user) {
                return res.status(404).json({
                    message: "User not found",
                });
            }

            if (
                user.bookmarkedPolls.some(
                    pollId => pollId.toString() === id
                )
            ) {
                return res.status(400).json({
                    message: "Already bookmarked",
                });
            }

            user.bookmarkedPolls.push(id);
            user.totalPollsBookmarked += 1;

            await user.save();

            res.status(200).json({
                message: "Poll bookmarked successfully",
                bookmarkedPolls: user.bookmarkedPolls,
            });

        } catch (error) {
            res.status(500).json({
                message: "error in bookmarking",
                error: error.message,
            });
        }
    };

    // ================= BOOKMARKED POLLS =================
    export const getBookmarkedPolls = async (req, res) => {
        const userId = req.user._id;

        try {
            const user = await User.findById(userId).populate({
                path: "bookmarkedPolls",
                populate: {
                    path: "creator",
                    select: "fullName username profileImageUrl",
                },
            })
                .populate({
                    path: "bookmarkedPolls",
                    populate: {
                        path: "responses.voterId",
                        select: "fullName username profileImageUrl",
                    },

                });

            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            const updatedPolls = user.bookmarkedPolls.map((poll) => {
                const userHasVoted =
    poll.voters?.some(
        (v) => v.toString() === userId.toString()
    ) || false;

                return {
                    ...poll.toObject(),
                    userHasVoted,
                };
            });

            return res.status(200).json({
                bookmarkedPolls: updatedPolls
            });

        } catch (err) {
            return res.status(500).json({
                message: "Error fetching bookmarked polls",
                error: err.message
            });
        }
    };



    // ================= DELETE POLL =================
    export const deletePoll = async (req, res) => {
        const { id } = req.params;
        const userId = req.user._id;

        try {
            const poll = await Poll.findById(id);

            if (!poll) {
                return res.status(404).json({
                    message: "poll not found",
                });
            }

            if (poll.creator.toString() !== userId.toString()) {
                return res.status(403).json({
                    message: "not authorized to delete this",
                });
            }

            await Poll.findByIdAndDelete(id);

            await User.findByIdAndUpdate(
                userId,
                { $inc: { totalPollsCreated: -1 } }
            );

            return res.status(200).json({
                message: "Poll deleted successfully",
            });

        } catch (err) {
            return res.status(500).json({
                message: "error deleting poll",
                error: err.message,
            });
        }
    };