"use client";

import { Plus, X } from "lucide-react";
import { useState } from "react";

interface AddListProps {
  onAdd: (title: string) => void;
}

export function AddList({ onAdd }: AddListProps) {
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title.trim());
      setTitle("");
      setAdding(false);
    }
  };

  if (!adding) {
    return (
      <button
        onClick={() => setAdding(true)}
        className="flex items-center gap-2 w-[280px] flex-shrink-0 px-4 py-3 bg-white/20 hover:bg-white/30 rounded-xl text-white text-sm font-medium transition-colors"
      >
        <Plus size={16} />
        Add another list
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-[280px] flex-shrink-0 bg-gray-100 rounded-xl shadow-sm overflow-hidden">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter list title..."
        className="w-full px-3 py-2.5 text-sm bg-transparent outline-none placeholder-gray-400"
        autoFocus
      />
      <div className="flex items-center justify-between px-3 pb-2.5">
        <button
          type="submit"
          disabled={!title.trim()}
          className="px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Add list
        </button>
        <button
          type="button"
          onClick={() => {
            setAdding(false);
            setTitle("");
          }}
          className="p-1.5 text-gray-500 hover:bg-gray-200 rounded transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    </form>
  );
}
