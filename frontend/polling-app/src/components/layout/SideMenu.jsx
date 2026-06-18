import React, { useContext } from "react";
import { SIDE_MENU_DATA } from "../../utils/data";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext";

const SideMenu = ({ activeMenu }) => {
    const { clearUser } = useContext(UserContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        clearUser();
        navigate("/login", { replace: true });
    };

    const handleClick = (item) => {
        if (item.action === "logout") {
            handleLogout();
            return;
        }

        navigate(item.path);
    };
    console.log("activeMenu:", activeMenu);
    return (
        <div className="w-64 h-[calc(100vh-61px)] bg-slate-50/50 border-r border-slate-100 p-5 sticky top-[61px] z-20">
            {SIDE_MENU_DATA.map((item, index) => {
                const isActive = activeMenu === item.label;

                return (
                    <button
                        key={index}
                        onClick={() => handleClick(item)}
                        className={`w-full flex items-center gap-4 px-6 py-4 mb-3 rounded-xl transition-all duration-200
                            ${
                                isActive
                                    ? "bg-primary text-white shadow-md"
                                    : "text-slate-700 hover:bg-slate-100"
                            }`}
                    >
                        <item.icon className="text-xl" />
                        <span className="font-medium">{item.label}</span>
                    </button>
                );
            })}
        </div>
    );
};

export default SideMenu;