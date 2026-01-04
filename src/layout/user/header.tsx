import { useState } from "react";
import { BiXCircle } from "react-icons/bi";
import { RxHamburgerMenu } from "react-icons/rx";
import { useNavigate } from "react-router-dom";
import { DASHBOARD_SIDEBAR_LINKS } from "./sidebarData";
import SidebarLink from "./sidebarLink";

const Header = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLogoutConfirmation, setShowLogoutConfirmation] = useState(false);

  const handleLogoutConfirm = async () => {
    setShowLogoutConfirmation(false);
  };

  const handleLogoutCancel = () => {
    setShowLogoutConfirmation(false);
  };

  return (
    <header className="lg:sticky relative md:px-7 px-2 w-full overflow-hidden z-50 top-0 dark:bg-neutral-black bg-white h-16 base-theme-container flex items-center border-b border-gray-200">
      <div className="w-full flex items-center justify-between">
        {/* Left section (hamburger) */}
        <div className="flex items-center gap-4">
          <span
            className="lg:hidden text-text-main pl-3 dark:text-warmGray-300 cursor-pointer"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <RxHamburgerMenu className="text-[#E15B37]" size={24} />
          </span>
        </div>

        {/* Right section (user profile image) */}
        <div className="flex items-center gap-4">
        </div>
      </div>

      {/* Mobile sidebar */}
      <div
        className={`fixed top-0 left-0 z-50 -translate-x-[100vw] duration-200 ${sidebarOpen && "translate-x-[0] mobile-nav"
          } min-h-[120vh]`}
      >
        <aside className="sticky top-0 left-0 border-b shadow-md z-[100] h-[100vh] bg-white dark:bg-neutral-black w-[100vw] p-3 flex flex-col items-start transition-all duration-300">
          <div className="w-full">
            <div className="pl-2 pt-2">
              <button onClick={() => setSidebarOpen(false)}>
                <BiXCircle size={24} className="text-[#E15B37]" />
              </button>
            </div>
          </div>

          <div className="py-8 w-full border-b">
            <div className="flex flex-col gap-1.5">
              {DASHBOARD_SIDEBAR_LINKS.map((link) =>
                link.visible ? (
                  <SidebarLink
                    key={link.key}
                    link={link}
                    onClick={() => setSidebarOpen(false)}
                  />
                ) : (
                  <></>
                )
              )}
            </div>
          </div>


        </aside>
      </div>
    </header>
  );
};

export default Header;
