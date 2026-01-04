import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Logo from "../../assets/logo.png";

const HamburgerIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 12H21M3 6H21M3 18H21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CloseIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 6L6 18M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

interface NavLink {
  id: number;
  title: string;
  url: string;
}

const Navbar: React.FC = () => {
  const [navbarShadow, setNavbarShadow] = useState(false);
  const [toggle, setToggle] = useState(false);
  const location = useLocation();

  const navLinks: NavLink[] = [
    { id: 1, title: "HOME", url: "/" },
    { id: 2, title: "CONTACT", url: "/contact" },
    { id: 3, title: "BLOG", url: "/blog" },
    // { id: 4, title: "Games", url: "/games" },
  ];

  useEffect(() => {
    const handleScroll = () => setNavbarShadow(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (url: string) => location.pathname === url;

  return (
    <nav className={`border-b-2 border-white fixed top-0 w-full bg-black shadow-md z-50 transition-shadow ${navbarShadow ? "shadow-lg" : ""}`}>
      <div className="container mx-auto flex items-center justify-between px-5 md:px-0 py-3">
        <a href="/">
          <div className="w-[6.5rem] flex justify-center items-center">
            <img src={Logo} alt="Logo" width="180" height="40" className="h-10 w-auto" />
          </div>

          <p className="text-white text-sm">WILLA MANUEL</p>
        </a>

        <button onClick={() => setToggle(!toggle)} className="lg:hidden focus:outline-none">
          {toggle ? <CloseIcon /> : <HamburgerIcon />}
        </button>

        <div className="lg:flex items-center space-x-6 hidden">
          {navLinks.map((nav) => (
            <a
              key={nav.id}
              href={nav.url}
              className={`text-xl text-white font-medium pb-2 transition-all duration-300
                ${isActive(nav.url) ? "border-b-2 border-white" : "border-b-2 border-transparent"}
                hover:border-white`}
            >
              {nav.title}
            </a>
          ))}
        </div>
      </div>

      {/* Mobile Menu */}
      {toggle && (
        <div className="absolute left-0 top-19 w-full h-screen bg-black shadow-md lg:hidden flex flex-col items-center justify-center">
          <ul className="space-y-6 text-center">
            {navLinks.map((nav) => (
              <li key={nav.id}>
                <a
                  href={nav.url}
                  className={`text-white text-xl pb-1 ${isActive(nav.url) ? "border-b-2 border-white" : "border-b-2 border-transparent"
                    } hover:border-white transition-all duration-300`}
                  onClick={() => setToggle(false)}
                >
                  {nav.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
