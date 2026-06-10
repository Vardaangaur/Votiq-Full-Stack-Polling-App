import React from 'react'
import { HiOutlineTrash, HiPlus } from 'react-icons/hi'

const OptionImageSelector = ({ imageList, setImageList }) => {

    const handleAddImage = (event) => {
        const file = event.target.files[0];

        if (file && imageList.length < 4) {
            const reader = new FileReader();

            reader.onload = () => {
                setImageList(prev => [
                    ...prev,
                    { base64: reader.result, file },
                ]);
            };

            reader.readAsDataURL(file);
        }

        event.target.value = null;
    };

    const handleDeleteImage = (index) => {
        const updatedList = imageList.filter((_, i) => i !== index);
        setImageList(updatedList);
    };

    return (
        <div>
            {imageList?.length > 0 && (
                <div className='grid grid-cols-2 gap-4 mb-4'>
                    {imageList?.map((item, index) => (
                        <div
                            key={index}
                            className='bg-gray-200/20 rounded-md relative p-2'
                        >
                            <img
                                src={item.base64}
                                alt="preview"
                                className='w-full h-36 object-contain rounded-md'
                            />

                            <button
                                onClick={() => handleDeleteImage(index)}
                                className="absolute top-2 right-2 bg-white p-1 rounded-full shadow"
                            >
                                <HiOutlineTrash className='text-red-500 text-lg' />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {imageList?.length < 4 && (
                <div className='flex items-center gap-5'>
                    <input
                        type='file'
                        accept='image/jpeg,image/png'
                        onChange={handleAddImage}
                        className='hidden'
                        id="imageInput"
                    />

                    <label htmlFor='imageInput' className='btn-small flex items-center gap-1'>
                        <HiPlus className='text-lg' />
                        Select Image
                    </label>
                </div>
            )}
        </div>
    )
}

export default OptionImageSelector;