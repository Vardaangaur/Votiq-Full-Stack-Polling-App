import React, { useContext, useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import useUserAuth from '../../hooks/useUserAuth';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import EmptyCard from '../../components/cards/EmptyCard';
import HeaderWithFilter from '../../components/layout/HeaderWithFilter';
import PollCard from '../../components/PollCards/PollCard';
import CREATE_ICON from '../../assets/create-icon.svg';
import { UserContext } from '../../context/UserContext';

const PAGE_SIZE = 10;

const MyPolls = () => {
    useUserAuth();

    const { user } = useContext(UserContext);
    const navigate = useNavigate();

    const [allPolls, setAllPolls] = useState([]);
    const [stats, setStats] = useState({});
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);
    const [filterType, setFilterType] = useState('');

    const fetchAllPolls = async (overridePage = page) => {
        if (loading) return;

        setLoading(true);

        try {
            const response = await axiosInstance.get(
                `${API_PATHS.POLLS.GET_ALL}?page=${overridePage}&limit=${PAGE_SIZE}&type=${filterType}&creatorId=${user?._id}`
            );

            if (response.data?.polls?.length > 0) {
                setAllPolls((prevPolls) =>
                    overridePage === 1
                        ? response.data.polls
                        : [...prevPolls, ...response.data.polls]
                );

                setStats(response.data?.stats || {});
                setHasMore(response.data.polls.length === PAGE_SIZE);
            } else {
                if (overridePage === 1) {
                    setAllPolls([]);
                }

                setHasMore(false);
            }
        } catch (error) {
            console.log('Something went wrong while fetching polls:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setPage(1);
        fetchAllPolls(1);
    }, [filterType]);

    useEffect(() => {
        if (page !== 1) {
            fetchAllPolls();
        }
    }, [page]);

    return (
        <DashboardLayout activeMenu="Dashboard">
            <div className="my-5 mx-auto">

                <HeaderWithFilter
                    title="My Polls"
                    filterType={filterType}
                    setFilterType={setFilterType}
                />

                {allPolls.length === 0 && !loading && (
                    <EmptyCard
                        imgSrc={CREATE_ICON}
                        message="Welcome! You haven't created any polls yet."
                        btnText="Create Poll"
                        onClick={() => navigate("/create/poll")}
                    />
                )}

                <div className="mt-6 space-y-4">
                    {allPolls.map((poll) => (
                        <PollCard
                            key={`dashboard_${poll._id}`}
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

export default MyPolls;