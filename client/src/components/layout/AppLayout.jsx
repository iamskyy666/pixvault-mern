import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import SideBar from "./SideBar";
import NavBar from "./Navbar";
import CreateAlbumModal from "../albums/CreateAlbumModal";
import UploadModal from "../photos/UploadModal";

function AppLayout() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isMobileSideBarOPen, setIsMobileSideBarOPen] = useState(false);
  const [createAlbumState, setCreateAlbumState] = useState({ isOpen: false });

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setIsMobileSideBarOPen(false);
  }, [location.pathname]);

  const openCreateAlbum = (photoIds = []) => {
    setCreateAlbumState({ isOpen: true, photoIds });
  };

  const handleAlbumCreate = () => {
    setCreateAlbumState({ isOpen: false, photoIds: [] });
    navigate(`/albums/${album._id}`);
  };

  const handleUploadSuccess = () => {
    window.dispatchEvent(new CustomEvent("media-uploaded"));
  };

  return (
    <div className="h-screen flex flex-col bg-white overflow-hidden">
      <NavBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onUploadClick={() => setIsUploadOpen(true)}
        onToggleSideBar={() => setIsMobileSideBarOPen((prev) => !prev)}
      />
      <div className="flex-1 flex overflow-hidden min-h-0 relative">
        <SideBar
          onCloseMobile={() => setIsMobileSideBarOPen(false)}
          onCreateAlbumClick={() => openCreateAlbum()}
          onUploadClick={() => setIsUploadOpen(true)}
        />
        <main className="app-main-content">
          <Outlet
            context={{
              searchQuery,
              onOpenUpload: () => setIsUploadOpen(true),
              openCreateAlbum,
            }}
          />
        </main>
      </div>

      <CreateAlbumModal
        isOpen={createAlbumState.isOpen}
        onClose={() => setCreateAlbumState({ isOpen: false, photoIds: [] })}
        onAlbumCreated={handleAlbumCreate}
        initialPhotoIds={createAlbumState.photoIds}
      />
      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUploadSuccess={handleUploadSuccess}
      />
    </div>
  );
}

export default AppLayout;
