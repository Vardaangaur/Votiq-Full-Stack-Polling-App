import React, { useState } from 'react'
import { HiOutlineTrash, HiPlusCircle } from 'react-icons/hi';

const OptionInput = ({ optionList, setOptionList, pollData }) => {

    const [option, setOption] = useState("");

    const handleAddOption = () => {
        if (!option.trim()) return;

        setOptionList([...optionList, option]);
        setOption("");
    };

    const handleDeleteOption = (index) => {
        const updated = optionList.filter((_, i) => i !== index);
        setOptionList(updated);
    };

    return (
        <div>
            {optionList.map((item, index) => (
                <div
                    key={index}
                    className='flex justify-between bg-gray-200/80 px-4 py-2 rounded-md mb-3'
                >
                    <p className='text-xs font-medium text-black'>
                        {item}
                    </p>

                    <button onClick={() => handleDeleteOption(index)}>
                        <HiOutlineTrash className='text-lg text-red-500' />
                    </button>
                </div>
            ))}

            {optionList.length < 4 && (
                <div className='flex items-center gap-5 mt-4'>
                    <input
                        type="text"
                        placeholder='enter option'
                        value={option}
                        onChange={(e) => setOption(e.target.value)}
                        className='w-full text-[13px] text-black outline-none bg-gray-200/80 px-3 py-[6px] rounded-md'
                    />

                    <button
                        className='btn-small text-nowrap py-[6px] flex items-center gap-1'
                        onClick={handleAddOption}
                    >
                        <HiPlusCircle className='text-lg' />
                        Add Option
                    </button>
                </div>
            )}

           
        </div>
    )
}

export default OptionInput;