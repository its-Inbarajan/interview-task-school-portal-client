import React from "react";
import { Outlet } from "react-router-dom";

export const Layout = () => {
  return (
    <React.Fragment>
      <main className="dark:bg-gray-900 grid grid-cols-1 md:grid-cols-12 min-h-dvh">
        <header className="col-span-1 md:col-span-12 fixed w-full">
          {/* <Header /> */}
          Navbar
        </header>

        <aside className="hidden dark:bg-gray-900 border-r-[1px] border-r-gray-800 dark:border-r-white bg-white md:block mt-14 md:col-span-4 lg:col-span-3 xl:col-span-2 overflow-hidden">
          {/* <Sidebar /> */}
          Sidebar
        </aside>

        <section className="col-span-1 mt-14 overflow-auto py-2 md:col-span-8 lg:col-span-9 xl:col-span-10">
          <Outlet />
        </section>
      </main>
    </React.Fragment>
  );
};
