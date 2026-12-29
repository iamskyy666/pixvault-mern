import { XIcon } from "lucide-react";

function BulkSelectionBar({
  count,
  onClear,
  onFavorite,
  onAddToAlbum,
  onTrash,
}) {
  if (count === 0) return null;

  return (
    <div className="bulk-bar-container">
      <div className="flex items-center gap-2 border-r border-slate-200 pr-3">
        <button className="p-1 hover:bg-slate-100 rounded-full text-shadow-amber-400 hover:text-slate-600 transition cursor-pointer" title="Clear selection">
          <XIcon className="size-3.5" />
        </button>
        <span className=""></span>
      </div>
    </div>
  );
}

export default BulkSelectionBar;
