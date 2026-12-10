import React from "react";
import { Toaster } from "react-hot-toast";
import { Navigate, Route, Routes } from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";
import AuthPage from "./pages/AuthPage";
import PhotosPage from "./pages/PhotosPage";
import FavoritesPage from "./pages/FavoritesPage";
import AlbumsPage from "./pages/AlbumsPage";
import AlbumDetailPage from "./pages/AlbumDetailPage";
import TrashPage from "./pages/TrashPage";

function App() {
  return (
    <>
      <h3>App/Home-Page</h3>
      <Toaster position="bottom-right" />
      <Routes>
        {/* PUBLIC ROUTE(S) 👥 */}
        <Route path="/login" element={<AuthPage />} />

        {/* PROTECTED ROUTE(S) 🔐 */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<PhotosPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/albums" element={<AlbumsPage />} />
          <Route path="/albums/:id" element={<AlbumDetailPage />} />
          <Route path="/trash" element={<TrashPage />} />
        </Route>

        {/* FALLBACK/UNREGISTERED ROUTE(S) ⚠️ */}
        <Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes>
    </>
  );
}

export default App;

