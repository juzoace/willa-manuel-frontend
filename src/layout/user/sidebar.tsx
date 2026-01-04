import { useState } from "react";
import SidebarLink from "./sidebarLink";
import { DASHBOARD_SIDEBAR_LINKS } from "./sidebarData";
import Logo from "../../assets/logo.png";
import { FiLogOut } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ThunkDispatch } from "@reduxjs/toolkit";


const Sidebar = () => {
  const [showLogoutConfirmation, setShowLogoutConfirmation] = useState(false);
  const navigate = useNavigate();



  return (
    <aside className="sticky top-0 left-0 h-screen min-h-[100vh] w-[80vw] lg:w-[256px] border-b p-4 pl-8 flex-col dark:bg-neutral-black lg:flex hidden">
      {/* Logo */}
      <div className="flex justify-left mb-10">
        <img src={Logo} alt="logo" className="w-[6rem]" />
      </div>

      {/* Sidebar Links */}
      <div className="flex flex-col justify-between h-full">
        {/* <p className="mb-4 font-light text-xs">Menu</p> */}
        <p className="mb-2 font-light text-xs text-gray-400 uppercase">Menu</p>
        <div className="flex flex-col gap-1.5 border-b pb-8 w-[11.5rem]">
          {DASHBOARD_SIDEBAR_LINKS.map((link) => (
            link.visible && <SidebarLink key={link.key} link={link} />
          ))}
        </div>

        {/* Logout Button at Bottom */}
        <div className="mt-auto py-6">
          <div
            className="flex items-center gap-3 text-[#E15B37] cursor-pointer hover:text-[#E15B37] transition ml-4"
            onClick={() => setShowLogoutConfirmation(true)}
          >
            <FiLogOut color="[#E15B37]" size={22} />
            <span className="hidden lg:flex text-sm font-medium">Log Out</span>
          </div>

          
          
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
