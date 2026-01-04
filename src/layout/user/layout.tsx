import React from "react";
import Sidebar from "./sidebar";
import Header from "./header";

type ILayoutProps = {
  children: React.ReactNode;
};

function Layout({ children }: ILayoutProps) {

  return (
    <>
      <div className=" w-full flex flex-row">
        <Sidebar />
        <div className="flex flex-col flex-1">
          <Header />
          <main className="flex-1 md:px-7 main bg-[#E15B37]  text-white sm:px-2 px-5 py-7 h-[100%]  overflow-y-auto">
            {children}

          </main>
          <div className=" hidden md:block bg-white h-[4rem]">
          </div>
        </div>
        <div className="md:w-[4.5rem]"></div>
      </div>
    </>
  );
}

export default Layout;
