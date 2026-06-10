import React from "react";
import moment from "moment";
import CharAvatar from "../cards/CharAvatar.jsx";
const PollOptionVoteResult = ({ label, optionVotes, totalVotes }) => {
    const progress =
        totalVotes > 0
            ? Math.round((optionVotes / totalVotes) * 100)
            : 0;

    return (
        <div className="w-full bg-slate-200/80 rounded-md h-6 relative mb-3">
            <div
                className="h-6 rounded bg-blue-500"
                style={{ width: `${progress}%` }}
            ></div>

            <span className="absolute inset-0 flex items-center justify-between text-gray-800 text-[12px] font-medium mx-4">
                <span>{label}</span>
                <span className="text-[11px] text-slate-500">
                    {progress}%
                </span>
            </span>
        </div>
    );
};

const ImagePollResult = ({ imgUrl, optionVotes, totalVotes }) => {
    return (
        <div>
            <div className="w-full bg-gray-800 flex items-center gap-2 mb-4 rounded-md overflow-hidden">
                <img
                    src={imgUrl}
                    alt=""
                    className="w-full h-36 object-contain"
                />
            </div>

            <PollOptionVoteResult
                optionVotes={optionVotes}
                totalVotes={totalVotes}
            />
        </div>
    );
};

const OpenEndedPollResponse = ({
    profileImageUrl,
    userFullName,
    response,
    createdAt,
}) => {
    return (
        <div className="mb-8 ml-3">
            <div className="flex gap-3">
                {profileImageUrl ? (
                    <img
                        src={profileImageUrl}
                        alt=""
                        className="w-8 h-8 rounded-full"
                    />
                ) : (
                    <CharAvatar
                        fullName={userFullName}
                        style="w-8 h-8 text-[10px] bg-sky-800/40"
                    />
                )}

                <div>
                    <p className="text-[13px] text-black">
                        {userFullName}
                        <span className="mx-1 text-[10px] text-slate-500">
                            •
                        </span>
                        <span className="text-[10px] text-slate-500">
                            {createdAt}
                        </span>
                    </p>

                    <p className="text-xs text-slate-700">
                        {response}
                    </p>
                </div>
            </div>
        </div>
    );
};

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
                            label={`${option.optionText} ${
                                type === "rating" ? "star" : ""
                            }`}
                            optionVotes={option.votes}
                            totalVotes={voters || 0}
                        />
                    ))}
                </>
            );

        case "image-based":
            return (
                <div className="grid grid-cols-2 gap-4">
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
            return (
                <>
                    {responses.map((response) => (
                        <OpenEndedPollResponse
                            key={response._id}
                            profileImageUrl={
                                response.voterId?.profileImageUrl
                            }
                            userFullName={
                                response.voterId?.fullName
                            }
                            response={response.responseText}
                            createdAt={
                                response.createdAt
                                    ? moment(
                                          response.createdAt
                                      ).fromNow()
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