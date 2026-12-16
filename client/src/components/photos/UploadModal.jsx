import { Film, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "react-hot-toast";
import Loading from "../common/Loading";

const UploadModal = ({ isOpen, onClose, onUploadSuccess }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  async function handleUpload() {
    console.log("Selected Files:", selectedFiles);
  }

  function handleClose() {
    previews.forEach((p) => URL.revokeObjectURL(p.url));
    setSelectedFiles([]);
    setPreviews([]);
    setUploading(false);
    onClose();
  }

  function handleFiles(files) {
    if (!files) return;
    const validFiles = Array.from(files).filter(
      (file) =>
        file.type.startsWith("image/") || file.type.startsWith("video/"),
    );

    if (validFiles.length === 0) {
      toast.error("Please select valid image or video files.");
      return;
    }

    const newSelected = [...selectedFiles, ...validFiles];
    setSelectedFiles(newSelected);

    const newPreviews = validFiles.map((file) => ({
      url: URL.createObjectURL(file),
      isVideo: file.type.startsWith("video/"),
      name: file.name,
    }));

    setPreviews((prev) => [...prev, ...newPreviews]);
  }

  function removeFile(idx) {
    if (previews[idx]) {
      URL.revokeObjectURL(previews[idx].url);
    }
    setSelectedFiles((prev) => prev.filter((_, i) => i !== idx));
    setPreviews((prev) => prev.filter((_, i) => i !== idx));
  }

  return (
    <div className="modal-backdrop">
      <div className="modal-box-lg">
        {/* HEADER */}
        <div className="modal-header">
          <div className="">
            <h2 className="">Upload To My Vault</h2>
            <p className="">Upload and organize your photos & videos.</p>
          </div>
          <button
            onClick={handleClose}
            disabled={uploading}
            className="p-2 hover:bg-slate-100 text-slate-400 hover:text-slate-600 rounded-full transition cursor-pointer">
            <X className="size-5" />
          </button>
        </div>

        {/* CONTENT */}
        <div className="p-6 overflow-y-auto space-y-4">
          {/* DRAG AND DROP BOX */}
          <div
            className={`upload-dropzone ${isDragging ? "upload-dropzone-active" : "upload-dropzone-idle"}`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={(e) => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              handleFiles(e.dataTransfer.files);
            }}
            onClick={() => fileInputRef.current?.click()}>
            <h3 className="font-medium text-slate-800 text-sm capitalize">
              Drag & drop{" "}
              <span className="text-red-600">photos and videos</span> here, or
              browse.
            </h3>

            <p className="text-xs text-slate-400 mt-1">
              Supports PNG, JPG, GIF, MP4, MOV, WEBM(upto 100MB each)
            </p>
            <input
              type="file"
              className="hidden"
              ref={fileInputRef}
              multiple
              accept="image/*,video/*"
              onChange={(e) => handleFiles(e.target.files)}
            />
          </div>
          {/* PREVIEW GRID */}
          {previews.length > 0 && (
            <div className="">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-600 font-medium">
                  Selected ({previews.length})
                </span>
                <button
                  className=""
                  onClick={() => {
                    previews.forEach((p) => URL.revokeObjectURL(p.url));
                    setSelectedFiles([]);
                    setPreviews([]);
                  }}>
                  Clear all
                </button>
              </div>
              {/* IMAGES IN GRID LAYOUT*/}
              <div className="grid grid-cols-4 gap-3 max-h-48 overflow-y-auto p-1">
                {previews.map((preview, idx) => (
                  <div
                    className="relative group aspect-square rounded-xl overflow-hidden border border-slate-200 bg-slate-100"
                    key={idx}>
                    {preview.isVideo ? (
                      <div className="size-full relative bg-slate-900 flex items-center justify-center">
                        <video
                          src={preview.url}
                          className="size-full object-cover"
                          muted
                          playsInline
                        />
                        <div className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black/70 backdrop-blur-xs rounded text-[10px] text-white flex items-center gap-1">
                          <Film className="size-3 text-orange-400" />{" "}
                          <span>Video</span>
                        </div>
                      </div>
                    ) : (
                      <img
                        alt="upload-preview"
                        src={preview.url}
                        className="size-full object-cover"
                      />
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(idx);
                      }}
                      className="absolute top-1 right-1 p-1 bg-black/60 hover:bg-rose-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition cursor-pointer">
                      <X className="size-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="modal-footer">
          <div className="flex items-center gap-2">
            <button
              onClick={handleClose}
              disabled={uploading}
              className="btn-secondary">
              Cancel
            </button>
            <button
              onClick={handleUpload}
              disabled={uploading || selectedFiles.length === 0}
              className="btn-primary">
              {uploading ? (
                <>
                  <Loading inline size="xs" />
                  <span className="">Uploading...</span>
                </>
              ) : (
                <span className="">
                  Upload{" "}
                  {selectedFiles.length > 0 ? `(${selectedFiles.length})` : ""}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadModal;
