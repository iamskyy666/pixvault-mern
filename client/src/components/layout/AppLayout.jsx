import React from "react";
import { Outlet } from "react-router-dom";

function AppLayout() {
  return (
    <div>
      <p>Nav Bar - AppLayout</p>
      <p>Side Bar - AppLayout</p>
      <main className="app-main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
