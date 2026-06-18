import React, { useState } from "react";
import { FaBookmark, FaRegBookmark } from "react-icons/fa";

const PollActions = ({
  isVoteComplete,
  inputCaptured,
  onVoteSubmit,
  isBookmarked,
  toggleBookmark,
  isMyPoll,
  pollClosed,
  onClosePoll,
  onDelete,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleVoteClick = async () => {
    setIsSubmitting(true);

    try {
      await onVoteSubmit();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {(isVoteComplete || pollClosed) && (
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            pollClosed
              ? "bg-orange-100 text-orange-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {pollClosed ? "Closed" : "Voted"}
        </span>
      )}

      {isMyPoll && !pollClosed && (
        <button
          onClick={onClosePoll}
          disabled={isSubmitting}
          className="px-3 py-1.5 text-xs font-medium rounded-lg border border-orange-200 bg-orange-50 text-orange-700 hover:bg-orange-100 transition"
        >
          Close
        </button>
      )}

      {isMyPoll && (
        <button
          onClick={onDelete}
          disabled={isSubmitting}
          className="px-3 py-1.5 text-xs font-medium rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 transition"
        >
          Delete
        </button>
      )}

      <button
        onClick={toggleBookmark}
        className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition"
      >
        {isBookmarked ? (
          <FaBookmark className="text-slate-700 text-sm" />
        ) : (
          <FaRegBookmark className="text-slate-500 text-sm" />
        )}
      </button>

      {inputCaptured && !isVoteComplete && !pollClosed && (
        <button
          onClick={handleVoteClick}
          disabled={isSubmitting}
          className="ml-auto px-4 py-2 rounded-lg bg-slate-800 text-white text-sm font-medium hover:bg-slate-700 disabled:opacity-50 transition"
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      )}
    </div>
  );
};

export default PollActions;