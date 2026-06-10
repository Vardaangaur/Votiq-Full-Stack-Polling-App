import React, { useContext, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import useUserAuth from "../../hooks/useUserAuth";
import { UserContext } from "../../context/UserContext";
import { POLL_TYPE } from "../../utils/data";
import OptionInput from "../../components/input/OptionInput";
import OptionImageSelector from "../../components/input/OptionImageSelector"; // ✅ FIXED IMPORT
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import toast from "react-hot-toast";

const CreatePoll = () => {
    useUserAuth();

    const { user,onPollCreateOrDelete } = useContext(UserContext);

    const [pollData, setPollData] = useState({
        question: "",
        type: "",
        options: [],
        imageOptions: [],
        error: "",
    });

    const clearData = () => {
        setPollData({
            question: "",
            type: "",
            options: [],
            imageOptions: [],

            error: ""
        })
    };

    const updateImageAndGetLink = async (imageOptions) => {
        const optionPromises = imageOptions.map(async (imageOption) => {
            try {
                const imgUploadRes = await uploadImage(imageOption.file);
                return imgUploadRes.imageUrl || ""
            } catch (err) {
                toast.error("error in uploading img");
                return "";
            }
        });

        const optionArr = await Promise.all(optionPromises);
        return optionArr;
    }

    const getOptions = async () => {
        switch (pollData.type) {
            case "single-choice":
                return pollData.options;

            case "image-choice":
                const options = await updateImageAndGetLink(pollData.imageOptions)
                return options;

            default:
                return [];
        }
    }

    // Create a New Poll
    const handleCreatePoll = async () => {
        const { question, type, options, imageOptions } = pollData;


        setPollData(prev => ({ ...prev, error: "" }));

        if (!question.trim() || !type) {
            console.log("CREATE:", { question, type, options, imageOptions });

            setPollData(prev => ({
                ...prev,
                error: "Question & Type are required",
            }));
            return;
        }

        if (type === "single-choice" && options.length < 2) {
            setPollData(prev => ({
                ...prev,
                error: "Enter at least 2 options",
            }));
            return;
        }

        if (type === "image-based" && imageOptions.length < 2) {
            setPollData(prev => ({
                ...prev,
                error: "Upload at least 2 images",
            }));
            return;
        }

        console.log("NO_ERR:", pollData);

        const optionData = await getOptions();

        try {
            const response = await axiosInstance.post(API_PATHS.POLLS.CREATE, {
                question,
                type,
                options: optionData,
                creatorId: user._id,
            });

            if (response) {
                toast.success("Poll Created Successfully");
                onPollCreateOrDelete();
                clearData();
            }

        } catch (error) {
            const message =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong";

            console.error("CREATE POLL ERROR:", error);
            toast.error(message);
        }
    };

    return (
        <DashboardLayout activeMenu="Create Poll">
            <div className="bg-gray-100/10 my-5 p-5 rounded-lg mx-auto">

                <h2 className="text-lg text-black font-medium">
                    Create Poll
                </h2>

                {/* QUESTION */}
                <div className="mt-3">
                    <label className="text-xs font-medium text-slate-600">
                        QUESTION
                    </label>

                    <textarea
                        className="w-full mt-2 p-2 rounded-md border outline-none"
                        value={pollData.question}
                        onChange={(e) =>
                            setPollData({
                                ...pollData,
                                question: e.target.value,
                            })
                        }
                    />
                </div>

                {/* POLL TYPE */}
                <div className="mt-3">
                    <label className="text-xs font-medium text-slate-600">
                        POLL TYPE
                    </label>

                    <div className="flex gap-4 flex-wrap mt-3">
                        {POLL_TYPE.map((item) => (
                            <div
                                key={item.value}
                                className={`option-chip ${pollData.type === item.value
                                    ? "text-white bg-primary border-primary"
                                    : "border border-sky-100"
                                    }`}
                                onClick={() =>
                                    setPollData({
                                        ...pollData,
                                        type: item.value,
                                    })
                                }
                            >
                                {item.label}
                            </div>
                        ))}
                    </div>
                </div>

                {/* TEXT OPTIONS */}
                {pollData.type === "single-choice" && (
                    <div className="mt-5">
                        <label className="text-xs font-medium text-slate-600">
                            OPTIONS
                        </label>

                        <div className="mt-3">
                            <OptionInput
                                optionList={pollData.options}
                                setOptionList={(newOptions) =>
                                    setPollData({
                                        ...pollData,
                                        options: newOptions,
                                    })
                                }
                                pollData={pollData}
                                setPollData={setPollData}
                            />
                        </div>
                    </div>
                )}

                {/* IMAGE OPTIONS */}
                {pollData.type === "image-based" && (
                    <div className="mt-5">
                        <label className="text-xs font-medium text-slate-600">
                            IMAGE OPTIONS
                        </label>

                        <div className="mt-3">
                            <OptionImageSelector
                                imageList={pollData.imageOptions}
                                setImageList={(value) =>
                                    setPollData({
                                        ...pollData,
                                        imageOptions: value,
                                    })
                                }
                            />
                        </div>
                    </div>
                )}

                {pollData.error && (
                    <p className="text-xs font-medium text-red-500 mt-5">
                        {pollData.error}
                    </p>
                )}
                <button className="btn-primary py-2 mt-6" onClick={handleCreatePoll}>
                    Create
                </button>
            </div>
        </DashboardLayout>
    );
};

export default CreatePoll;