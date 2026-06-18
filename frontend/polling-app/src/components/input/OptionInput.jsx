import React, { useState } from "react";
import { HiOutlineTrash, HiPlusCircle } from "react-icons/hi";

const OptionInput = ({ optionList, setOptionList }) => {
    const [option, setOption] = useState("");

    const handleAddOption = () => {
        if (!option.trim()) return;

        setOptionList([...optionList, option.trim()]);
        setOption("");
    };

    const handleDeleteOption = (index) => {
        const updated = optionList.filter((_, i) => i !== index);
        setOptionList(updated);
    };

    return (
        <div className="w-full">

            {/* OPTION LIST */}
            {optionList.map((item, index) => (
                <div
                    key={index}
                    className="
                        flex items-center justify-between
                        bg-blue-50 border border-blue-100
                        px-4 py-2 rounded-lg mb-2
                        hover:border-blue-300 transition
                    "
                >
                    <p className="text-sm text-slate-700 font-medium truncate">
                        {item}
                    </p>

                    <button
                        onClick={() => handleDeleteOption(index)}
                        className="p-1 rounded-md hover:bg-red-50 transition"
                    >
                        <HiOutlineTrash className="text-lg text-red-500" />
                    </button>
                </div>
            ))}

            {/* INPUT AREA */}
            {optionList.length < 4 && (
                <div className="flex items-center gap-3 mt-4">

                    <input
                        type="text"
                        placeholder="Enter option..."
                        value={option}
                        onChange={(e) => setOption(e.target.value)}
                        className="
                            w-full text-sm text-slate-700
                            outline-none
                            bg-white border border-slate-200
                            px-3 py-2 rounded-lg
                            focus:border-blue-400 focus:ring-2 focus:ring-blue-100
                            transition
                        "
                    />

                    <button
                        onClick={handleAddOption}
                        className="
                            flex items-center gap-1
                            bg-blue-500 hover:bg-blue-600
                            text-white text-sm font-medium
                            px-3 py-2 rounded-lg
                            transition
                            whitespace-nowrap
                        "
                    >
                        <HiPlusCircle className="text-lg" />
                        Add
                    </button>

                </div>
            )}

        </div>
    );
};

export default OptionInput;