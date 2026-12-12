import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import SideBar from "./SideBar";
import NavBar from "./Navbar";

function AppLayout() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isUploadOpen, setIsUploadOPen] = useState(false);
  const [isMobileSideBarOPen, setIsMobileSideBarOPen] = useState(false);

  return (
    <div>
      <NavBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onUploadClick={() => setIsUploadOPen(true)}
        onToggleSideBar={() => setIsMobileSideBarOPen((prev) => !prev)}
      />
      <SideBar/>
      <main className="app-main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
