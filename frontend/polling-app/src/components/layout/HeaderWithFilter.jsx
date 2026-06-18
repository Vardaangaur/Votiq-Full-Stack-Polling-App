import React, { useState } from "react";
import { IoCloseOutline, IoFilterOutline } from "react-icons/io5";
import { POLL_TYPE } from "../../utils/data";

const HeaderWithFilter = ({ title, filterType, setFilterType }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center justify-between relative">
      <h2 className="sm:text-xl font-medium text-black">
        {title}
      </h2>

      <div>
        <button
          className={`flex items-center gap-2 text-sm text-white bg-primary px-4 py-2 ${
            open ? "rounded-t-lg" : "rounded-lg"
          }`}
          onClick={() => {
            if (filterType !== "") setFilterType("");
            setOpen(!open);
          }}
        >
          {filterType !== "" ? (
            <>
              <IoCloseOutline className="text-lg" />
              Clear
            </>
          ) : (
            <>
              <IoFilterOutline className="text-lg" />
              Filter
            </>
          )}
        </button>

        {open && (
          <div className="flex flex-wrap gap-2 bg-white p-4 rounded-b-lg shadow-md absolute right-0 z-10">
            {[{ label: "ALL", value: "" }, ...POLL_TYPE].map((type) => (
              <button
                key={type.value}
                onClick={() => {
                  setFilterType(type.value);
                  setOpen(false);
                }}
                className={`text-xs px-4 py-1 rounded-lg whitespace-nowrap ${
                  filterType === type.value
                    ? "text-white bg-sky-900"
                    : "text-black bg-sky-100"
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HeaderWithFilter;