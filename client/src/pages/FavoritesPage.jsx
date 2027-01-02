import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { DUMMY_MEDIA } from "../assets/assets";
import Loading from "../components/common/Loading";
import PhotoGrid from "../components/photos/PhotoGrid";
import { PhotoLightbox } from "../components/photos/PhotoLightbox";

function FavoritesPage() {
  const { searchQuery } = useOutletContext();

  const [selectedIds, setSelectedIds] = useState([]);
  const [activePhoto, setActivePhoto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [photos, setPhotos] = useState([]);

  async function fetchFavorites() {
    setTimeout(() => {
      setPhotos(DUMMY_MEDIA.slice(5, 9));
      setLoading(false);
    }, 500);
  }

  useEffect(() => {
    fetchFavorites();
  }, [searchQuery]);

  function toggleSelect(id) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  async function toggleFavorite(id) {
    console.log("toggleFavorite(), id:", id);
  }

  async function handleTrash(id) {
    console.log("handleTrash(), id:", id);
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* PAGE-HEADER */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-200/60">
        <div className="">
          <h2 className="text-2xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
            Favorites{" "}
            {photos.length > 0 && (
              <span className="text-sm font-medium text-slate-400 bg-slate-100 px-2.5 py-0.5 rounded-full">
                {photos.length}
              </span>
            )}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Your starred photos and videos for quick access.
          </p>
        </div>
      </div>
      {loading ? (
        <>
          <Loading />
        </>
      ) : photos.length === 0 ? (
        <div className="empty-state-card">
          <h3 className="text-lg font-medium text-slate-800">
            No favorites yet
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-xs">
            Click the star icon on any photo or video in your collection to add
            it to your favorites.
          </p>
        </div>
      ) : (
        <PhotoGrid
          photos={photos}
          selectedIds={selectedIds}
          onToggleSelect={toggleSelect}
          onSelectPhoto={() => setActivePhoto(photos)}
          onToggleFavorite={toggleFavorite}
        />
      )}

      <PhotoLightbox
        photos={photos}
        currentPhoto={activePhoto}
        onClose={() => setActivePhoto(null)}
        onToggleFavorite={toggleFavorite}
        onTrashPhoto={handleTrash}
      />
    </div>
  );
}

export default FavoritesPage;
