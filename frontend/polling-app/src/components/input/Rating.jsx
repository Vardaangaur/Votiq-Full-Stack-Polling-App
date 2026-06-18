import React, { useState } from "react";
import { HiMiniStar } from "react-icons/hi2";

const Rating = ({
  maxStars = 5,
  value = 0,
  onChange,
  readOnly = false,
}) => {
  const [hoverValue, setHoverValue] = useState(0);

  const displayValue = hoverValue || value;

  const handleKeyDown = (e, starValue) => {
    if (readOnly || !onChange) return;

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onChange(starValue);
    }
  };

  return (
    <div
      className={`flex gap-2 ${readOnly ? "cursor-default" : "cursor-pointer"}`}
      role="radiogroup"
    >
      {Array.from({ length: maxStars }).map((_, index) => {
        const starValue = index + 1;

        return (
          <button
            key={index}
            type="button"
            disabled={readOnly}
            onClick={() => !readOnly && onChange?.(starValue)}
            onMouseEnter={() => !readOnly && setHoverValue(starValue)}
            onMouseLeave={() => !readOnly && setHoverValue(0)}
            onKeyDown={(e) => handleKeyDown(e, starValue)}
            className={`text-3xl transition-colors outline-none ${
              starValue <= displayValue
                ? "text-yellow-400"
                : "text-gray-300"
            }`}
            aria-label={`Rate ${starValue} out of ${maxStars}`}
          >
            <HiMiniStar />
          </button>
        );
      })}
    </div>
  );
};

export default Rating;