"use client";

import { Plus, X } from "lucide-react";
import { useState } from "react";

interface AddCardProps {
  listId: string;
  onAdd: (listId: string, title: string, description: string) => void;
}

export function AddCard({ listId, onAdd }: AddCardProps) {
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(listId, title.trim(), description.trim());
      setTitle("");
      setDescription("");
    }
  };

  if (!adding) {
    return (
      <button
        onClick={() => setAdding(true)}
        className="flex items-center gap-1.5 w-full px-3 py-2 text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <Plus size={16} />
        Add a card
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="px-2 py-2">
      <textarea
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter a title for this card..."
        rows={2}
        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 resize-none placeholder-gray-400"
        autoFocus
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Add a description (to-dos, details, etc.)..."
        rows={3}
        className="w-full px-3 py-2 mt-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 resize-none placeholder-gray-400"
      />
      <div className="flex items-center gap-1.5 mt-2">
        <button
          type="submit"
          disabled={!title.trim()}
          className="px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Add card
        </button>
        <button
          type="button"
          onClick={() => {
            setAdding(false);
            setTitle("");
            setDescription("");
          }}
          className="p-1.5 text-gray-500 hover:bg-gray-200 rounded transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    </form>
  );
}
