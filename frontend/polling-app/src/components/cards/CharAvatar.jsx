import React from "react";

const CharAvatar = ({
  fullName = "",
  width = "w-12",
  height = "h-12",
  style = "",
}) => {
  const getInitial = (name) =>
    name?.trim()?.charAt(0)?.toUpperCase() || "?";

  return (
    <div
      className={`
        ${width}
        ${height}
        ${style}
        flex items-center justify-center
        rounded-full
        bg-gradient-to-br from-[#fe424d] to-pink-500
        text-white
        font-semibold
        shadow-sm
        select-none
      `}
    >
      {getInitial(fullName)}
    </div>
  );
};

export default CharAvatar;