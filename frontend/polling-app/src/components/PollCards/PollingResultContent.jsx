import React from "react";
import moment from "moment";
import CharAvatar from "../cards/CharAvatar.jsx";

/* -------------------- OPTION RESULT BAR -------------------- */
const PollOptionVoteResult = ({ label, optionVotes, totalVotes }) => {
  const progress =
    totalVotes > 0
      ? Math.round((optionVotes / totalVotes) * 100)
      : 0;

  return (
    <div className="w-full bg-blue-50 border border-blue-100 rounded-xl h-9 relative overflow-hidden mb-3">

      {/* PROGRESS */}
      <div
        className="h-full transition-all duration-500"
        style={{
          width: `${progress}%`,
          background: "var(--color-primary)",
        }}
      />

      {/* TEXT */}
      <div className="absolute inset-0 flex items-center justify-between px-4 text-sm font-medium text-slate-800">
        <span className="truncate max-w-[70%]">{label}</span>
        <span className="text-xs text-[var(--color-primary)] font-semibold">
          {progress}%
        </span>
      </div>
    </div>
  );
};

/* -------------------- IMAGE RESULT -------------------- */
const ImagePollResult = ({ imgUrl, optionVotes, totalVotes }) => {
  return (
    <div>
      <div className="w-full mb-4 rounded-xl overflow-hidden border border-blue-100 bg-blue-50">
        <img
          src={imgUrl}
          alt=""
          className="w-full h-40 object-cover"
        />
      </div>

      <PollOptionVoteResult
        optionVotes={optionVotes}
        totalVotes={totalVotes}
      />
    </div>
  );
};

/* -------------------- OPEN RESPONSE -------------------- */
const OpenEndedPollResponse = ({
  profileImageUrl,
  userFullName,
  response,
  createdAt,
}) => {
  return (
    <div className="mb-4 p-4 rounded-xl border border-blue-100 bg-blue-50">
      <div className="flex gap-3">

        {profileImageUrl ? (
          <img
            src={profileImageUrl}
            alt=""
            className="w-8 h-8 rounded-full object-cover border border-blue-100"
          />
        ) : (
          <CharAvatar
            fullName={userFullName}
            width="w-8"
            height="h-8"
            style="text-[10px]"
          />
        )}

        <div>
          <p className="text-sm font-medium text-slate-800">
            {userFullName}
            <span className="mx-1 text-slate-400">•</span>
            <span className="text-xs text-[var(--color-primary)]">
              {createdAt}
            </span>
          </p>

          <p className="mt-1 text-sm text-slate-700 leading-6">
            {response}
          </p>
        </div>

      </div>
    </div>
  );
};

/* -------------------- MAIN -------------------- */
const PollingResultContent = ({ type, options, voters, responses }) => {
  switch (type) {
    case "single-choice":
    case "yes/no":
    case "rating":
      return (
        <>
          {options.map((option) => (
            <PollOptionVoteResult
              key={option._id}
              label={`${option.optionText}${
                type === "rating" ? " Star" : ""
              }`}
              optionVotes={option.votes}
              totalVotes={voters || 0}
            />
          ))}
        </>
      );

    case "image-based":
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {options.map((option) => (
            <ImagePollResult
              key={option._id}
              imgUrl={option.optionText || ""}
              optionVotes={option.votes}
              totalVotes={voters || 0}
            />
          ))}
        </div>
      );

    case "open-ended":
      if (!responses?.length) {
        return (
          <div className="py-8 text-center text-slate-400">
            No responses yet.
          </div>
        );
      }

      return (
        <>
          {responses.map((response) => (
            <OpenEndedPollResponse
              key={response._id}
              profileImageUrl={response.voterId?.profileImageUrl}
              userFullName={response.voterId?.fullName}
              response={response.responseText}
              createdAt={
                response.createdAt
                  ? moment(response.createdAt).fromNow()
                  : ""
              }
            />
          ))}
        </>
      );

    default:
      return null;
  }
};

export default PollingResultContent;