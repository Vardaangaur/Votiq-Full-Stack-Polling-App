import React, { useContext, useEffect, useState, useCallback } from 'react';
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

    // ================= FETCH POLLS =================
    const fetchAllPolls = useCallback(async (overridePage = 1) => {
        if (loading || !user?._id) return;

        setLoading(true);

        try {
            const response = await axiosInstance.get(
                `${API_PATHS.POLLS.GET_ALL}?page=${overridePage}&limit=${PAGE_SIZE}&type=${filterType}&creatorId=${user._id}`
            );

            const polls = response.data?.polls || [];

            if (polls.length > 0) {
                setAllPolls((prev) =>
                    overridePage === 1 ? polls : [...prev, ...polls]
                );

                setStats(response.data?.stats || {});
                setHasMore(polls.length === PAGE_SIZE);
            } else {
                if (overridePage === 1) {
                    setAllPolls([]);
                }
                setHasMore(false);
            }
        } catch (error) {
            console.log('Error fetching polls:', error?.response?.data || error.message);
        } finally {
            setLoading(false);
        }
    }, [filterType, user?._id, loading]);

    // ================= INITIAL + FILTER CHANGE =================
    useEffect(() => {
        setPage(1);
        fetchAllPolls(1);
    }, [filterType, user?._id]);

    // ================= PAGINATION =================
    useEffect(() => {
        if (page !== 1) {
            fetchAllPolls(page);
        }
    }, [page]);

    // ================= REFRESH ON FOCUS (IMPORTANT FIX) =================
    useEffect(() => {
        const handleFocus = () => {
            setPage(1);
            fetchAllPolls(1);
        };

        window.addEventListener("focus", handleFocus);

        return () => window.removeEventListener("focus", handleFocus);
    }, [fetchAllPolls]);

    return (
        <DashboardLayout activeMenu="My Polls">
            <div className="my-5 mx-auto">

                <HeaderWithFilter
                    title="My Polls"
                    filterType={filterType}
                    setFilterType={setFilterType}
                />

                {/* EMPTY STATE */}
                {allPolls.length === 0 && !loading && (
                    <EmptyCard
                        imgSrc={CREATE_ICON}
                        message="You haven't created any polls yet."
                        btnText="Create Poll"
                        onClick={() => navigate("/create/poll")}
                    />
                )}

                {/* POLL LIST */}
                <div className="mt-6 space-y-4">
                    {allPolls.map((poll) => (
                        <PollCard
                            key={poll._id}
                            pollId={poll._id}
                            question={poll.question}
                            type={poll.type}
                            options={poll.options}
                            voters={poll.voters?.length || 0}
                            responses={poll.responses || []}

                            // ✅ FIXED CREATOR MAPPING
                            creatorProfileImg={poll.creator?.profileImageUrl}
                            creatorName={poll.creator?.fullName}
                            creatorUsername={poll.creator?.username}

                            userHasVoted={poll.userHasVoted}
                            isMyPoll={true}
                            isPollClosed={poll.closed}
                            createdAt={poll.createdAt}
                        />
                    ))}
                </div>

                {/* LOAD MORE (optional) */}
                {hasMore && allPolls.length > 0 && (
                    <div className="text-center mt-6">
                        <button
                            onClick={() => setPage((p) => p + 1)}
                            disabled={loading}
                            className="px-4 py-2 bg-slate-100 rounded-lg text-sm hover:bg-slate-200"
                        >
                            {loading ? "Loading..." : "Load More"}
                        </button>
                    </div>
                )}

            </div>
        </DashboardLayout>
    );
};

export default MyPolls;