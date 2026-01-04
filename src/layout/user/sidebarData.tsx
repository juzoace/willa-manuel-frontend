import React from "react";
import {  PiCodesandboxLogo,  PiMoney  } from "react-icons/pi"

type SidebarLink = Array<{
  key: string;
  label: string;
  path: string;
  icon: React.ReactNode;
  allowedRoles: Array<number>;
  visible?: boolean;
}>;

export const DASHBOARD_SIDEBAR_LINKS: SidebarLink = [
  
  {
    key: "Dashboard",
    label: "Dashboard",
    path: "/",
    icon: <PiCodesandboxLogo size={18} />,
    allowedRoles: [0],
    visible: true,
  },
  {
    key: "Transfer",
    label: " Transfer",
    path: "/transfer",
    icon: <PiMoney size={18} />,
    allowedRoles: [0],
    visible: true,
  }

 
 
];
export const DASHBOARD_SIDEBAR_TOOLS_LINKS: SidebarLink = [
];
