import React from "react";
import OptionInputTile from "../input/OptionInputTile";
import Rating from "../input/Rating";
import ImageOptionInputTile from "../input/ImageOptionInputTile";

const PollContent = ({
  type,
  options,
  selectedOptionIndex,
  onOptionSelect,
  rating,
  onRatingChange,
  userResponse,
  onResponseChange,
}) => {
  switch (type) {
    case "single-choice":
    case "yes/no":
      return (
        <div className="space-y-3">
          {options.map((option, index) => (
            <OptionInputTile
              key={option._id}
              isSelected={selectedOptionIndex === index}
              label={option.optionText || ""}
              onSelect={() => onOptionSelect(index)}
            />
          ))}
        </div>
      );

    case "rating":
      return (
        <div className="py-2">
          <Rating
            value={rating}
            onChange={onRatingChange}
          />
        </div>
      );

    case "image-based":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {options.map((option, index) => (
            <ImageOptionInputTile
              key={option._id}
              isSelected={selectedOptionIndex === index}
              imgUrl={option.optionText || ""}
              onSelect={() => onOptionSelect(index)}
            />
          ))}
        </div>
      );

    case "open-ended":
      return (
        <div className="mt-2">
          <textarea
            placeholder="Share your thoughts..."
            rows={4}
            value={userResponse}
            onChange={({ target }) =>
              onResponseChange(target.value)
            }
            className="
              w-full
              rounded-xl
              border
              border-slate-200
              bg-slate-50
              p-3
              text-sm
              text-slate-700
              placeholder:text-slate-400
              outline-none
              transition
              focus:border-primary
              focus:ring-2
              focus:ring-primary/20
              resize-none
            "
          />
        </div>
      );

    default:
      return null;
  }
};

export default PollContent;