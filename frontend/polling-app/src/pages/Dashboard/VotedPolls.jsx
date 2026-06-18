import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import useUserAuth from '../../hooks/useUserAuth';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import EmptyCard from '../../components/cards/EmptyCard';
import CREATE_ICON from '../../assets/create-icon.svg'; // Update path if needed
import PollCard from '../../components/PollCards/PollCard';

const VotedPolls = () => {
    useUserAuth();

    const navigate = useNavigate();

    const [votedPolls, setVotedPolls] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchVotedPolls = async () => {
        setLoading(true);

        try {
            const response = await axiosInstance.get(
                API_PATHS.POLLS.VOTED_POLLS
            );

            if (response.data?.polls) {
                setVotedPolls(response.data.polls);
            }
        } catch (error) {
            console.error(
                'Something went wrong while fetching voted polls:',
                error
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVotedPolls();
    }, []);

    return (
        <DashboardLayout activeMenu="Voted Polls">
            <div className="my-5 mx-auto">
                <h2 className="text-xl font-medium text-black">
                    Voted Polls
                </h2>

                {loading && (
                    <p className="mt-6 text-gray-500">
                        Loading voted polls...
                    </p>
                )}

                {!loading && votedPolls.length === 0 && (
                    <EmptyCard
                        imgSrc={CREATE_ICON}
                        message="You haven't voted on any polls yet."
                        btnText="Go to Dashboard"
                        onClick={() => navigate('/dashboard')}
                    />
                )}

                <div className="mt-6 space-y-4">
                    {votedPolls.map((poll) => (
                        <PollCard
                            key={poll._id}
                            pollId={poll._id}
                            question={poll.question}
                            type={poll.type}
                            options={poll.options}
                            voters={poll.voters?.length || 0}
                            responses={poll.responses || []}
                            creatorProfileImg={poll.creatorProfileImg}
                            creatorUserName={poll.creatorUserName}
                        />
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
};

export default VotedPolls;