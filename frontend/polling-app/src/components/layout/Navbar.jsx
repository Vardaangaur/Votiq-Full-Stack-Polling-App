import React, { useEffect, useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import SideMenu from "./SideMenu";
import { useLocation } from "react-router-dom";

const Navbar = ({ activeMenu }) => {
  const [openSideMenu, setOpenSideMenu] = useState(false);
  const location = useLocation();

  // 🔥 close menu automatically on route change
  useEffect(() => {
    setOpenSideMenu(false);
  }, [location.pathname]);

  return (
    <>
      <nav className="sticky top-0 z-30 flex items-center justify-between gap-4 px-5 py-4 bg-white border-b border-slate-200 shadow-sm">
        
        {/* LEFT - MENU BUTTON */}
        <button
          className="lg:hidden p-2 rounded-md hover:bg-slate-100 transition"
          onClick={() => setOpenSideMenu((prev) => !prev)}
        >
          {openSideMenu ? (
            <HiOutlineX className="text-2xl text-slate-700" />
          ) : (
            <HiOutlineMenu className="text-2xl text-slate-700" />
          )}
        </button>

        {/* CENTER / BRAND */}
        <h2 className="text-lg font-semibold text-slate-800 tracking-tight">
          Polling App
        </h2>

        {/* RIGHT SPACER (keeps layout balanced) */}
        <div className="w-8 lg:hidden" />
      </nav>

      {/* MOBILE SIDEMENU */}
      {openSideMenu && (
        <>
          {/* overlay */}
          <div
            className="fixed inset-0 bg-black/20 z-30 lg:hidden"
            onClick={() => setOpenSideMenu(false)}
          />

          {/* menu */}
          <div className="fixed top-[65px] left-0 z-40 bg-white shadow-xl lg:hidden w-64 border-r border-slate-200">
            <SideMenu activeMenu={activeMenu} />
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;