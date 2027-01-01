import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { DUMMY_MEDIA } from "../assets/assets";
import { FilmIcon, ImageIcon, Upload } from "lucide-react";
import Loading from "../components/common/Loading";
import PhotoGrid from "../components/photos/PhotoGrid";
import { PhotoLightbox } from "../components/photos/PhotoLightbox";
import BulkSelectionBar from "../components/photos/BulkSelectionBar";

const PhotosPage = () => {
  const { searchQuery, onOpenUpload, openCreateAlbum } = useOutletContext();

  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedIds, setSelectedIds] = useState([]);
  const [filterType, setFilterType] = useState("all");
  const [activePhoto, setActivePhoto] = useState(null);

  async function fetchPhotos() {
    setTimeout(() => {
      setPhotos(DUMMY_MEDIA);
      setLoading(false);
    }, 1000);
  }

  useEffect(() => {
    fetchPhotos();
  }, [searchQuery, filterType]);

  function toggleSelect(id) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  async function toggleFavorite(id) {
    // todo: After building backend ⌛
    console.log("id:", id);
  }

  async function handleTrash(id) {
    // todo: After building backend ⌛
    console.log("id:", id);
  }

  async function handleBulkFavorite() {
    // todo: After building backend ⌛
    console.log("selected_ids:", selectedIds);
  }

  async function handleBulkTrash() {
    // todo: After building backend ⌛
    console.log("selected_ids:", selectedIds);
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* HEADER INFO. */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/60">
        {/* LEFT */}
        <div className="">
          <h2 className="text-2xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
            Photos & Videos{" "}
            {photos.length > 0 && (
              <span className="text-sm font-semibold text-slate-400 bg-slate-100 px-2.5 py-0.5 rounded-full">
                {photos.length}
              </span>
            )}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            All your preserved photos and videos, automatically organized by
            date.
          </p>
        </div>
        {/* RIGHT */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center bg-slate-100 p-1 rounded-full text-xs font-medium text-slate-600">
            <button
              onClick={() => setFilterType("all")}
              className={`px-3 py-1 rounded-full transition cursor-pointer ${filterType === "all" ? "bg-white text-slate-900 font-semibold" : "hover:text-slate-900"}`}>
              All
            </button>
            <button
              onClick={() => setFilterType("image")}
              className={`flex items-center gap-1 px-3 py-1 rounded-full transition cursor-pointer ${filterType === "image" ? "bg-white text-slate-900 font-semibold" : "hover:text-slate-900"}`}>
              <ImageIcon className="size-3" />
              <span className="">Photos</span>
            </button>
            <button
              onClick={() => setFilterType("video")}
              className={`flex items-center gap-1 px-3 py-1 rounded-full transition cursor-pointer ${filterType === "video" ? "bg-white text-slate-900 font-semibold" : "hover:text-slate-900"}`}>
              <FilmIcon className="size-3" />
              <span className="">Videos</span>
            </button>
          </div>
        </div>
      </div>
      {/* MEDIA CONTENT */}
      {loading ? (
        <Loading />
      ) : photos.length === 0 ? (
        <div className="empty-state-card">
          <h3 className="">
            {searchQuery ? "No matching media" : "Your media library is empty"}
          </h3>
          <p className="">
            {searchQuery
              ? `No media found for ${searchQuery}. Try a different keyword.`
              : `Upload high quality photos and videos from your computer.`}
          </p>
          <button
            onClick={onOpenUpload}
            className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded-full transition cursor-pointer">
            <Upload className="size-4" />
            <span className="">Upload Media Now</span>
          </button>
        </div>
      ) : (
        <PhotoGrid
          photos={photos}
          selectedIds={selectedIds}
          onToggleSelect={toggleSelect}
          onToggleFavorite={toggleFavorite}
          onSelectPhoto={(photo) => setActivePhoto(photo)}
        />
      )}
      <PhotoLightbox
        photos={photos}
        currentPhoto={activePhoto}
        onClose={() => setActivePhoto(null)}
        onToggleFavorite={toggleFavorite}
        onTrashPhoto={handleTrash}
        onAddToAlbum={(photo) => {
          openCreateAlbum?.(photo._id);
        }}
      />
      <BulkSelectionBar
        count={selectedIds.length}
        onClear={() => setSelectedIds([])}
        onFavorite={handleBulkFavorite}
        onAddToAlbum={() => {
          openCreateAlbum?.(selectedIds);
          onTrash = { handleBulkTrash };
        }}
      />
    </div>
  );
};

export default PhotosPage;
