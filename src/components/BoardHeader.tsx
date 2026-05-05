"use client";

import { Pencil, Check, X } from "lucide-react";
import { useState } from "react";

interface BoardHeaderProps {
  title: string;
  onRename: (title: string) => void;
}

export function BoardHeader({ title, onRename }: BoardHeaderProps) {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);

  const handleSave = () => {
    if (editTitle.trim()) {
      onRename(editTitle.trim());
      setEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(title);
    setEditing(false);
  };

  return (
    <div className="flex items-center gap-2">
      {editing ? (
        <div className="flex items-center gap-1">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="px-2 py-1 text-lg font-bold text-gray-900 bg-white rounded outline-none border border-blue-300 focus:ring-2 focus:ring-blue-400"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
              if (e.key === "Escape") handleCancel();
            }}
          />
          <button onClick={handleSave} className="p-1 text-green-600 hover:bg-green-100 rounded transition-colors">
            <Check size={16} />
          </button>
          <button onClick={handleCancel} className="p-1 text-gray-400 hover:bg-gray-100 rounded transition-colors">
            <X size={16} />
          </button>
        </div>
      ) : (
        <button
          onClick={() => {
            setEditing(true);
            setEditTitle(title);
          }}
          className="flex items-center gap-1 px-2 py-1 text-lg font-bold text-white hover:bg-white/20 rounded transition-colors"
        >
          {title}
          <Pencil size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
      )}
    </div>
  );
}
