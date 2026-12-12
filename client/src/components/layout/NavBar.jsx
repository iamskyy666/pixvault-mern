import {
  LogOutIcon,
  MenuIcon,
  SearchIcon,
  SparkleIcon,
  UploadIcon,
  XIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function NavBar({
  searchQuery,
  onSearchChange,
  onUploadClick,
  onToggleSideBar,
}) {
  const { user } = { user: { name: "John Doe", email: "john@example.com" } }; //! DUMMY USER DATA
  const [dropdownOpen, setDropDownOpen] = useState(false);
  const dropDownRef = useRef(null);

  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropDownRef.current && !dropDownRef.current.contains(e.target)) {
        setDropDownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="navbar-header">
      {/* LEFT BRAND & MOBILE HAMBURGER */}
      <div className="navbar-brand">
        <button
          className="navbar-menu-btn"
          title="Toggle menu"
          aria-label="Toggle navigation menu">
          <MenuIcon className="size-5" />
        </button>
        <img src="/logo.png" alt="logo" className="size-8" />
        <h1 className="navbar-brand-text">MY PHOTOS</h1>
      </div>
      {/* CENTRE SEARCH BAR */}
      <div className="flex-1 max-w-2xl relative">
        <div className="navbar-search-wrapper">
          <SearchIcon className="size-4 text-slate-500 shrink-0 mr-2 sm:mr-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search photos, videos..."
            className="navbar-search-input"
          />
          {searchQuery ? (
            <button
              className="hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-600 transition p-0.5"
              onClick={() => onSearchChange("")}>
              <XIcon className="size-3.5 sm:size-4 text-slate-500" />
            </button>
          ) : (
            <div className="navbar-ai-badge">
              AI-Powered Search{" "}
              <SparkleIcon className="size-3.5 animate-spin text-slate-600 shrink-0" />
            </div>
          )}
        </div>
      </div>
      {/* RIGHT ACTION ICONS: UPLOAD & PROFILE */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <button
          onClick={onUploadClick}
          className="navbar-upload-btn"
          title="Upload photos & videos">
          <UploadIcon className="size-3.5" />
          <span className="hidden sm:inline">Upload</span>
        </button>

        {/* USER PROFILE MENU */}
        <div className="relative" ref={dropDownRef}>
          <button
            onClick={() => setDropDownOpen(!dropdownOpen)}
            className="navbar-avatar-btn">
            {user?.name?.charAt(0) || "U"}
          </button>
          {/* DROPDOWN */}
          {dropdownOpen && (
            <div className="navbar-dropdown">
              <div className="px-4 py-2 border-b border-slate-100">
                <p className="font-medium text-slate-800 text-sm truncate">
                  {user?.name}
                </p>
                <p className="text-xs text-slate-500 truncate">{user?.email}</p>
              </div>
              {/* LOGOUT BTN */}
              <div className="p-1">
                <button
                  onClick={() => {
                    setDropDownOpen(false);
                    navigate("/login");
                  }}
                  className="navbar-logout-btn">
                  <LogOutIcon className="size-3.5" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default NavBar;
