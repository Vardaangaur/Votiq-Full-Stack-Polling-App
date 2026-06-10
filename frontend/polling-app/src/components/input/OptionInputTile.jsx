import React from 'react';
import {
  MdRadioButtonChecked,
  MdRadioButtonUnchecked,
} from 'react-icons/md';

const OptionInputTile = ({
  label,
  isSelected,
  onSelect,
}) => {
  const getColors = isSelected
  ? 'text-white bg-primary border-sky-400'
  : 'text-black bg-slate-200/80 border-slate-200';

  return (
    <div>
      <button
        className={`w-full flex items-center gap-2 px-3 py-2 my-4 border rounded-md ${getColors}`}
        onClick={onSelect}
      >
        {isSelected ? (
          <MdRadioButtonChecked className="text-lg text-white" />
        ) : (
          <MdRadioButtonUnchecked className="text-lg text-slate-400" />
        )}

        <span className="text-[13px]">
          {label}
        </span>
      </button>
    </div>
  );
};

export default OptionInputTile;