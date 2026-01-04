import React from "react";
import styled from "styled-components";
import { Link, useLocation, LinkProps } from "react-router-dom";


type ModifiedLinkProps = {
  isActive?: boolean;
  isChildren?: boolean;
} & LinkProps;

const StyledLink = styled(Link)<ModifiedLinkProps>`
  display: flex;
  height: 42px;
  padding: 0.5rem 1rem 0.5rem 1rem;
  justify-content: flex-start;
  align-items: center;
  &:before {
    content: ".";
    position: "absolute";
    width: 5px;
    left: 0;
    top: 0;
    height: 42px;
    background-color: #78c2ed;
    display: ${(prop) => {
      return prop.isActive ? "block" : "none";
    }};
  }
`;

type ILink = {
  key: string;
  label: string;
  path: string;
  icon: React.ReactNode;
};
type ISidebarProps = {
  link: ILink;
  onClick?: () => void;
};

function SidebarLink({ link, onClick }: ISidebarProps) {
  const { pathname } = useLocation();
  return (
    <StyledLink
      to={link.path}
      className={` ${
        pathname === link.path
          ? " bg-[#E15B37] text-white dark:border-white dark:text-white/80 border rounded-full   "
          : `text-text-sub  dark:text-white/80  hover:bg-[#E15B37]/10 rounded-full `
      }    flex items-center  gap-4  duration-200   pl-8 py-2 text-[14px] leading-[150%] `}
      onClick={onClick}
    >
      <span className="">{link.icon}</span>
      <span className="  lg:flex">{link.label}</span>
    </StyledLink>
  );
}

export default SidebarLink;
