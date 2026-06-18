import React, { useContext, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import useUserAuth from "../../hooks/useUserAuth";
import { UserContext } from "../../context/UserContext";
import { POLL_TYPE } from "../../utils/data";
import OptionInput from "../../components/input/OptionInput";
import OptionImageSelector from "../../components/input/OptionImageSelector";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import toast from "react-hot-toast";

const CreatePoll = () => {
    useUserAuth();

    const { user, onPollCreateOrDelete } = useContext(UserContext);

    const [pollData, setPollData] = useState({
        question: "",
        type: "",
        options: [],
        imageOptions: [],
        error: "",
        loading: false,
    });

    const clearData = () => {
        setPollData({
            question: "",
            type: "",
            options: [],
            imageOptions: [],
            error: "",
            loading: false,
        });
    };

    const getOptions = () => {
        if (pollData.type === "single-choice") return pollData.options;

        if (pollData.type === "image-based") {
            return pollData.imageOptions.map((img) => img.url || img);
        }

        return [];
    };

    const handleCreatePoll = async () => {
        const { question, type } = pollData;

        if (!question.trim() || !type) {
            setPollData(prev => ({ ...prev, error: "Question & type required" }));
            return;
        }

        try {
            setPollData(prev => ({ ...prev, loading: true, error: "" }));

            const optionData = getOptions();

            const res = await axiosInstance.post(API_PATHS.POLLS.CREATE, {
                question,
                type,
                options: optionData,
                creatorId: user?._id,
            });

            if (res.data) {
                toast.success("Poll created successfully");
                onPollCreateOrDelete?.("create");
                clearData();
            }

        } catch (err) {
            toast.error(err?.response?.data?.message || "Something went wrong");
        } finally {
            setPollData(prev => ({ ...prev, loading: false }));
        }
    };

    return (
        <DashboardLayout activeMenu="Create Poll">

            {/* FULL WIDTH CONTAINER */}
            <div className="w-full px-6 py-6">

                {/* CARD (WIDER) */}
                <div className="w-full bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition">

                    {/* HEADER */}
                    <h2 className="text-2xl font-semibold text-slate-800">
                        Create Poll
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                        Share a question and get instant responses
                    </p>

                    {/* QUESTION */}
                    <div className="mt-6">
                        <label className="text-xs font-medium text-slate-500">
                            QUESTION
                        </label>

                        <textarea
                            rows={4}
                            className="w-full mt-2 p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-200 focus:border-[var(--color-primary)] transition"
                            value={pollData.question}
                            onChange={(e) =>
                                setPollData(prev => ({
                                    ...prev,
                                    question: e.target.value,
                                }))
                            }
                        />
                    </div>

                    {/* TYPE */}
                    <div className="mt-6">
                        <label className="text-xs font-medium text-slate-500">
                            POLL TYPE
                        </label>

                        <div className="flex flex-wrap gap-3 mt-3">
                            {POLL_TYPE.map((item) => (
                                <div
                                    key={item.value}
                                    onClick={() =>
                                        setPollData(prev => ({
                                            ...prev,
                                            type: item.value,
                                        }))
                                    }
                                    className={`px-4 py-2 rounded-full text-sm border cursor-pointer transition ${
                                        pollData.type === item.value
                                            ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
                                            : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
                                    }`}
                                >
                                    {item.label}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* OPTIONS */}
                    {pollData.type === "single-choice" && (
                        <div className="mt-6">
                            <label className="text-xs font-medium text-slate-500">
                                OPTIONS
                            </label>

                            <div className="mt-3">
                                <OptionInput
                                    optionList={pollData.options}
                                    setOptionList={(val) =>
                                        setPollData(prev => ({
                                            ...prev,
                                            options: val,
                                        }))
                                    }
                                />
                            </div>
                        </div>
                    )}

                    {/* IMAGE OPTIONS */}
                    {pollData.type === "image-based" && (
                        <div className="mt-6">
                            <label className="text-xs font-medium text-slate-500">
                                IMAGE OPTIONS
                            </label>

                            <div className="mt-3">
                                <OptionImageSelector
                                    imageList={pollData.imageOptions}
                                    setImageList={(val) =>
                                        setPollData(prev => ({
                                            ...prev,
                                            imageOptions: val,
                                        }))
                                    }
                                />
                            </div>
                        </div>
                    )}

                    {/* ERROR */}
                    {pollData.error && (
                        <p className="text-sm text-red-500 mt-4">
                            {pollData.error}
                        </p>
                    )}

                    {/* BUTTON */}
                    <button
                        onClick={handleCreatePoll}
                        disabled={pollData.loading}
                        className="btn-primary mt-7 py-3 text-sm disabled:opacity-60"
                    >
                        {pollData.loading ? "Creating..." : "Create Poll"}
                    </button>

                </div>
            </div>
        </DashboardLayout>
    );
};

export default CreatePoll;