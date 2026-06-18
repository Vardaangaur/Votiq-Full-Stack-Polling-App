import { useContext, useEffect } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { API_PATHS } from "../utils/apiPaths";
import axiosInstance from "../utils/axiosInstance";

const useUserAuth = () => {
    const { user, updateUser, clearUser } = useContext(UserContext);
    const navigate = useNavigate();

    useEffect(() => {
        let isMounted = true;

        const fetchUserInfo = async () => {
            if (user) return;

            const token = localStorage.getItem("token");

            if (!token) {
                clearUser();
                navigate("/login");
                return;
            }

            try {
                const response = await axiosInstance.get(
                    API_PATHS.AUTH.GET_USER_INFO,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                if (isMounted && response.data) {
                    updateUser(response.data);
                }

            } catch (error) {
                console.log("failed to fetch user info", error);

                if (isMounted) {
                    clearUser();
                    localStorage.removeItem("token");
                    navigate("/login");
                }
            }
        };

        fetchUserInfo();

        return () => {
            isMounted = false;
        };
    }, [user, updateUser, clearUser, navigate]);
};

export default useUserAuth;