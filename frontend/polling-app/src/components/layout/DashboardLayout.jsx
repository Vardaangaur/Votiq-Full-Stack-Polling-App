import React, { useContext } from "react";
import Navbar from "./Navbar";
import SideMenu from "./SideMenu";
import { UserContext } from "../../context/UserContext";
import UserDetailsCard from "../cards/UserDetailsCard";

const DashboardLayout = ({
  children,
  activeMenu,
}) => {
  const { user } = useContext(UserContext);
console.log(user);
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar activeMenu={activeMenu} />

      {user && (
        <div className="flex">
          {/* Sidebar */}
          <aside className="hidden xl:block">
            <SideMenu activeMenu={activeMenu} />
          </aside>

          {/* Main Content */}
          <main className="flex-1 px-4 md:px-6 py-5 min-w-0">
            {children}
          </main>

          {/* User Details */}
          <aside className="hidden lg:block p-5">
            <UserDetailsCard
              profileImageUrl={user?.profileImageUrl}
              fullName={user?.fullName}
              username={user?.username}
              totalPollsVotes={user?.totalPollsVotes || 0}
              totalPollsCreated={user?.totalPollsCreated || 0}
              totalPollsBookmarked={user?.totalPollsBookmarked || 0}
            />
          </aside>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;