import React, { useCallback, useContext, useState } from "react";
import { UserContext } from "../../context/UserContext";
import { getPollBookmarked } from "../../utils/helper";
import PollActions from "./PollActions";
import PollContent from "./PollContent";
import PollingResultContent from "./PollingResultContent";
import UserProfileInfo from "../Cards/UserProfileInfo";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { toast } from "react-hot-toast";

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
  const { user, onUserVoted, toggleBookmarkId ,onPollCreateOrDelete} =
    useContext(UserContext);

  const [selectedOptionIndex, setSelectedOptionIndex] =
    useState(-1);

  const [rating, setRating] = useState(0);
  const [userResponse, setUserResponse] = useState("");

  const [isVoteComplete, setIsVoteComplete] =
    useState(userHasVoted);

  const [pollResult, setPollResult] = useState({
    options,
    voters,
    responses,
  });

  const isPollBookmarked = getPollBookmarked(
    pollId,
    user?.bookmarkedPolls || []
  );

  const [pollBookmarked, setPollBookmarked] =
    useState(isPollBookmarked);

  const [pollClosed, setPollClosed] =
    useState(isPollClosed || false);

  const [pollDeleted, setPollDeleted] = useState(false);

  /**
   * Handle user input based on poll type
   */
  const handleInput = (value) => {
    if (type === "rating") {
      setRating(value);
    } else if (type === "open-ended") {
      setUserResponse(value);
    } else {
      setSelectedOptionIndex(value);
    }
  };

  /**
   * Prepare vote submission payload
   */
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

  /**
   * Fetch latest poll details
   */
  const getPollDetail = async () => {
    try {
      const response = await axiosInstance.get(
        API_PATHS.POLLS.GET_BY_ID(pollId)
      );

      if (response.data) {
        const pollDetails = response.data;

        setPollResult({
          options: pollDetails.options || [],
          voters: pollDetails.voters || 0,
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

  /**
   * Submit vote
   */
  const handleVoteSubmit = async () => {
    try {
      await axiosInstance.post(
        API_PATHS.POLLS.VOTE(pollId),
        getPostData()
      );

      await getPollDetail();

      onUserVoted?.();
      setIsVoteComplete(true);

      toast.success("Vote submitted successfully");
    } catch (error) {
      console.error(
        error?.response?.data?.message ||
          "Error submitting vote"
      );
    }
  };

  /**
   * Toggle bookmark status
   */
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
  //close
  
  const closePoll=async()=>{
    try{
      const response=await axiosInstance.post(API_PATHS.POLLS.CLOSE(pollId));

      if(response.data){
        setPollClosed(true);
        toast.success(response.data.message || "Poll closed succssdully");
      }
    }
    catch(error){
      toast.error("something went wrong");
      console.log("something went wrong",errror)
    }
  }

  const deletePoll=async()=>{
    try{
      const response=await axiosInstance.delete(API_PATHS.POLLS.DELETE(pollId));

      if(response.data){
        setPollDeleted(true);
        onPollCreateOrDelete();
        toast.success(response.data.message || "Poll closed succssdully");
      }
    }
    catch(error){
      toast.error("something went wrong");
      console.log("something went wrong",errror)
    }
  }
  return (
    !pollDeleted && (
      <div className="bg-slate-100/50 my-5 p-5 rounded-lg border border-slate-100 mx-auto">
        <div className="flex items-start justify-between">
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
            isPBookmarked={pollBookmarked}
            toggleBookmark={toggleBookmark}
            isMyPoll={isMyPoll}
            pollClosed={pollClosed}
            onClosePoll={closePoll}
            onDelete={deletePoll}
          />
        </div>

        <div className="ml-14 mt-3">
          <p className="text-[15px] text-black leading-8">
            {question}
          </p>

          <div className="mt-4">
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