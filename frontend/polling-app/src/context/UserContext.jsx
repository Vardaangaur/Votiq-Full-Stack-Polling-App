import React, { createContext, useState } from "react";

export const UserContext = createContext();

const UserProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    // ---------------- USER BASIC ACTIONS ----------------
    const updateUser = (userData) => {
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
    };

    const clearUser = () => {
        setUser(null);
        localStorage.removeItem("user");
    };

    // safe update helper
    const updateUserStats = (key, value) => {
        setUser((prev) => {
            if (!prev) return prev;

            const updatedUser = {
                ...prev,
                [key]: value,
            };

            localStorage.setItem("user", JSON.stringify(updatedUser));
            return updatedUser;
        });
    };

    // ---------------- VOTE ----------------
    const onUserVoted = () => {
        setUser((prev) => {
            if (!prev) return prev;

            const updatedUser = {
                ...prev,
                totalPollsVotes: (prev.totalPollsVotes || 0) + 1,
            };

            localStorage.setItem("user", JSON.stringify(updatedUser));
            return updatedUser;
        });
    };

    // ---------------- CREATE / DELETE POLL ----------------
    const onPollCreateOrDelete = (action = "create") => {
        setUser((prev) => {
            if (!prev) return prev;

            const current = prev.totalPollsCreated || 0;

            const updatedUser = {
                ...prev,
                totalPollsCreated:
                    action === "create" ? current + 1 : current - 1,
            };

            localStorage.setItem("user", JSON.stringify(updatedUser));
            return updatedUser;
        });
    };

    // ---------------- BOOKMARK ----------------
    const toggleBookmarkId = (id) => {
        setUser((prev) => {
            if (!prev) return prev;

            const bookmarks = prev.bookmarkedPolls || [];
            const exists = bookmarks.includes(id);

            const updatedUser = {
                ...prev,
                bookmarkedPolls: exists
                    ? bookmarks.filter((item) => item !== id)
                    : [...bookmarks, id],
                totalPollsBookmarked: exists
                    ? (prev.totalPollsBookmarked || 1) - 1
                    : (prev.totalPollsBookmarked || 0) + 1,
            };

            localStorage.setItem("user", JSON.stringify(updatedUser));
            return updatedUser;
        });
    };

    return (
        <UserContext.Provider
            value={{
                user,
                updateUser,
                clearUser,
                updateUserStats,
                onUserVoted,
                onPollCreateOrDelete,
                toggleBookmarkId,
            }}
        >
            {children}
        </UserContext.Provider>
    );
};

export default UserProvider;