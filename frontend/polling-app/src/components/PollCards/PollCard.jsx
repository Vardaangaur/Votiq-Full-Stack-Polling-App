import React, { useCallback, useContext, useState } from "react";
import { UserContext } from "../../context/UserContext";
import { getPollBookmarked } from "../../utils/helper";
import PollActions from "./PollActions";
import PollContent from "./PollContent";
import PollingResultContent from "./PollingResultContent";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { toast } from "react-hot-toast";
import UserProfileInfo from "../cards/UserProfileInfo"; 
const PollCard = ({
  pollId,
  question,
  type,
  options,
  voters,
  responses,
  creatorProfileImg,
  creatorName,
  creatorUsername,
  userHasVoted,
  isMyPoll,
  isPollClosed,
  createdAt,
}) => {
  const {
    user,
    onUserVoted,
    toggleBookmarkId,
    onPollCreateOrDelete,
  } = useContext(UserContext);

  const [selectedOptionIndex, setSelectedOptionIndex] =
    useState(-1);

  const [rating, setRating] = useState(0);
  const [userResponse, setUserResponse] = useState("");

  const [isVoteComplete, setIsVoteComplete] =
    useState(Boolean(userHasVoted));

  const [pollResult, setPollResult] = useState({
    options,
    voters,
    responses,
  });

  const [pollClosed, setPollClosed] =
    useState(isPollClosed || false);

  const [pollDeleted, setPollDeleted] = useState(false);

  const isPollBookmarked = getPollBookmarked(
    pollId,
    user?.bookmarkedPolls || []
  );

  const [pollBookmarked, setPollBookmarked] =
    useState(isPollBookmarked);

  const handleInput = (value) => {
    if (type === "rating") {
      setRating(value);
    } else if (type === "open-ended") {
      setUserResponse(value);
    } else {
      setSelectedOptionIndex(value);
    }
  };

  const getPostData = useCallback(() => {
    if (type === "open-ended") {
      return {
        responseText: userResponse,
        voterId: user?._id,
      };
    }

    if (type === "rating") {
      return {
        optionIndex: rating - 1,
        voterId: user?._id,
      };
    }

    return {
      optionIndex: selectedOptionIndex,
      voterId: user?._id,
    };
  }, [
    type,
    userResponse,
    rating,
    selectedOptionIndex,
    user,
  ]);

  const getPollDetail = async () => {
    try {
      const response = await axiosInstance.get(
        API_PATHS.POLLS.GET_BY_ID(pollId)
      );

      if (response.data) {
        const pollDetails = response.data;

        setPollResult({
          options: pollDetails.options || [],
          voters: pollDetails.voters?.length || 0,
          responses: pollDetails.responses || [],
        });
      }
    } catch (error) {
      console.error(
        error?.response?.data?.message ||
          "Error fetching poll details"
      );
    }
  };

const handleVoteSubmit = async () => {
  try {
    const response = await axiosInstance.post(
      API_PATHS.POLLS.VOTE(pollId),
      getPostData()
    );

    await getPollDetail();

    setIsVoteComplete(true);
    onUserVoted?.();

    toast.success("Vote submitted successfully");
  } catch (error) {
    const msg = error?.response?.data?.message;

    // IMPORTANT FIX
    if (msg === "User already voted") {
      setIsVoteComplete(true);
      toast.error("You already voted on this poll");
      await getPollDetail();
      return;
    }

    toast.error(msg || "Error submitting vote");
  }
};

  const toggleBookmark = async () => {
    try {
      const response = await axiosInstance.post(
        API_PATHS.POLLS.BOOKMARK(pollId)
      );

      toggleBookmarkId?.(pollId);
      setPollBookmarked((prev) => !prev);

      toast.success(response.data.message);
    } catch (error) {
      console.error(error?.response?.data);
    }
  };

  const closePoll = async () => {
    try {
      const response = await axiosInstance.post(
        API_PATHS.POLLS.CLOSE(pollId)
      );

      if (response.data) {
        setPollClosed(true);
        toast.success(
          response.data.message ||
            "Poll closed successfully"
        );
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    }
  };

  const deletePoll = async () => {
    try {
      const response = await axiosInstance.delete(
        API_PATHS.POLLS.DELETE(pollId)
      );

      if (response.data) {
        setPollDeleted(true);

        onPollCreateOrDelete?.("delete");

        toast.success(
          response.data.message ||
            "Poll deleted successfully"
        );
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    }
  };

  const pollTypeLabel = {
    "yes/no": "Yes / No",
    "single-choice": "Single Choice",
    rating: "Rating",
    "image-based": "Image Based",
    "open-ended": "Open Ended",
  };

  return (
    !pollDeleted && (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-5 shadow-sm hover:shadow-md transition-all duration-200">
        <div className="flex items-center justify-between gap-4">
          <UserProfileInfo
            imgUrl={creatorProfileImg}
            fullName={creatorName}
            username={creatorUsername}
            createdAt={createdAt}
          />

          <PollActions
            pollId={pollId}
            isVoteComplete={isVoteComplete}
            inputCaptured={
              !!(
                userResponse ||
                selectedOptionIndex >= 0 ||
                rating
              )
            }
            onVoteSubmit={handleVoteSubmit}
            isBookmarked={pollBookmarked}
            toggleBookmark={toggleBookmark}
            isMyPoll={isMyPoll}
            pollClosed={pollClosed}
            onClosePoll={closePoll}
            onDelete={deletePoll}
          />
        </div>

        <div className="ml-14 mt-4">
          <p className="text-base font-medium text-slate-800 leading-7">
            {question}
          </p>

          <div className="mt-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
              {pollTypeLabel[type] || type}
            </span>
          </div>

          <div className="mt-5">
            {isVoteComplete || pollClosed ? (
              <PollingResultContent
                type={type}
                options={pollResult.options || []}
                voters={pollResult.voters}
                responses={pollResult.responses || []}
              />
            ) : (
              <PollContent
                type={type}
                options={options}
                selectedOptionIndex={selectedOptionIndex}
                onOptionSelect={setSelectedOptionIndex}
                rating={rating}
                onRatingChange={setRating}
                userResponse={userResponse}
                onResponseChange={setUserResponse}
                handleInput={handleInput}
              />
            )}
          </div>
        </div>
      </div>
    )
  );
};

export default PollCard;