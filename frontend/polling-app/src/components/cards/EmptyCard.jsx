import React from "react";

const EmptyCard = ({ imgSrc, message, btnText, onClick }) => {
  return (
    <div className="bg-white border border-slate-200 flex flex-col items-center justify-center mt-6 py-16 rounded-xl shadow-sm">

      {/* Image */}
      <img
        src={imgSrc}
        alt="empty-state"
        className="w-40 md:w-52 opacity-90"
      />

      {/* Message */}
      <p className="w-2/3 text-sm md:text-[14px] text-slate-600 text-center leading-6 mt-6">
        {message}
      </p>

      {/* Button */}
      {btnText && (
        <button
          className="btn-primary px-6 py-2 mt-6"
          onClick={onClick}
        >
          {btnText}
        </button>
      )}
    </div>
  );
};

export default EmptyCard;