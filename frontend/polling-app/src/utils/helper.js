export const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

export const getInitial = (fullName) => {
    if (!fullName) return "";

    return fullName
        .split(" ")
        .filter(Boolean)
        .map((word) => word[0])
        .join("")
        .toUpperCase();
};

export const getPollBookmarked = (pollId, userBookmarks = []) => {
    return userBookmarks.includes(pollId);
};