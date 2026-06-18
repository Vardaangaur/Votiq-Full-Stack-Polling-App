import React from "react";
import {
  MdRadioButtonChecked,
  MdRadioButtonUnchecked,
} from "react-icons/md";

const OptionInputTile = ({ label, isSelected, onSelect }) => {
  return (
    <button
      onClick={onSelect}
      className={`
        w-full flex items-center gap-3 px-3 py-2 my-2 rounded-md border
        transition-all duration-200
        ${
          isSelected
            ? "bg-blue-500 text-white border-blue-500 shadow-sm"
            : "bg-slate-100 text-slate-700 border-slate-200 hover:border-blue-300 hover:bg-blue-50"
        }
      `}
    >
      {isSelected ? (
        <MdRadioButtonChecked className="text-lg text-white" />
      ) : (
        <MdRadioButtonUnchecked className="text-lg text-slate-400" />
      )}

      <span className="text-sm font-medium truncate">
        {label}
      </span>
    </button>
  );
};

export default OptionInputTile;