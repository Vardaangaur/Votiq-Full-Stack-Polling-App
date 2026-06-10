import React, { useContext } from 'react'
import Navbar from './Navbar'
import SideMenu from './SideMenu'
import { UserContext } from '../../context/UserContext'
import UserDetailsCard from '../cards/UserDetailsCard'

const DashboardLayout = ({ children, activeMenu }) => {
    const {user}=useContext(UserContext);
    return (
        <div>
            <Navbar activeMenu={activeMenu}/>
            {user && <div className='flex '>
                <div className='max-[1080px]:hidden'>
                    <SideMenu activeMenu={activeMenu} />
                </div>
                <div className='grow mx-5'>
                    {children}
                </div>
                <div className='hidden md:block mr-5'>
                    
                    <UserDetailsCard
                        profileImageUrl={user?.profileImageUrl}
                        fullame={user?.fullName}
                        username={user?.username}
                        totalPollsVotes={user?.totalPollsVotes || 0}
                        totalPollCreated={user?.totalPollCreated || 0}
                        totalPollsBookmarked={user?.totalPollsBookmarked || 0}
                    />
                </div>
            </div>}
        </div>
    )
}

export default DashboardLayout