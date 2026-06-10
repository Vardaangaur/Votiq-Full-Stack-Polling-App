export const BASE_URL = 'http://localhost:8000';

export const API_PATHS = {
    AUTH: {
        REGISTER: "/api/v1/auth/register",
        LOGIN: "/api/v1/auth/login",
        GET_USER_INFO: "/api/v1/auth/getUser",
        UPDATE_PROFILE: "/api/v1/auth/update"
    },
    IMAGE: {
        UPLOAD_IMAGE: "/api/v1/auth/upload-image"
    },
    POLLS: {
        CREATE: "/api/v1/poll/create",
        GET_ALL: "/api/v1/poll/getAllPolls",
        GET_BY_ID: (pollId) => `/api/v1/poll/${pollId}`,
        VOTE: (pollId) => `/api/v1/poll/${pollId}/vote`,
        CLOSE: (pollId) => `/api/v1/poll/${pollId}/close`,
        DELETE: (pollId) => `/api/v1/poll/${pollId}`,
        GET_VOTED: "/api/v1/poll/votedPolls",
        GET_BOOKMARKED: "/api/v1/poll/bookmarked",
        BOOKMARK: (pollId) => `/api/v1/poll/${pollId}/bookmark`
    }
};