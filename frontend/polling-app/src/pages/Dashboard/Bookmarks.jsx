import React, { useContext, useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import useUserAuth from '../../hooks/useUserAuth';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import EmptyCard from '../../components/cards/EmptyCard';
import CREATE_ICON from '../../assets/create-icon.svg'; // Update path if needed
import { UserContext } from '../../context/UserContext';
import PollCard from '../../components/PollCards/PollCard';

const Bookmarks = () => {
  useUserAuth();

  const navigate = useNavigate();

  const {user}=useContext(UserContext)

  const [bookmarkedPolls, setBookmarkedPolls] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBookmarkedPolls = async () => {
    if (loading) return;

    setLoading(true);

    try {
      const response = await axiosInstance.get(
        API_PATHS.POLLS.GET_BOOKMARKED
      );

      if (response.data?.bookmarkedPolls?.length > 0) {
        setBookmarkedPolls((prevPolls) => [
          ...prevPolls,
          ...response.data.bookmarkedPolls,
        ]);
      }
    } catch (error) {
      console.log(
        'Something went wrong while fetching bookmarked polls:',
        error
      );
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchBookmarkedPolls();
  }, []);

  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="my-5 mx-auto">
        <h2 className="text-xl font-medium text-black">
          Bookmarked Polls
        </h2>

        {loading && (
          <p className="mt-6 text-gray-500">
            Loading bookmarked polls...
          </p>
        )}

        {!loading && bookmarkedPolls.length === 0 && (
          <EmptyCard
            imgSrc={CREATE_ICON}
            message="You haven't bookmarked any polls yet."
            btnText="Browse Polls"
            onClick={() => navigate('/dashboard')}
          />
        )}

        <div className="mt-6 space-y-4">
          {bookmarkedPolls.map((poll) => (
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

export default Bookmarks;