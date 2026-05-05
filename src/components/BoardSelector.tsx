"use client";

import { Plus, LayoutGrid, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

interface BoardSelectorProps {
  boards: { id: string; title: string }[];
  activeBoardId: string;
  onSelectBoard: (id: string) => void;
  onCreateBoard: (title: string) => void;
  onDeleteBoard: (id: string) => void;
}

export function BoardSelector({
  boards,
  activeBoardId,
  onSelectBoard,
  onCreateBoard,
  onDeleteBoard,
}: BoardSelectorProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [creating, setCreating] = useState(false);
  const [newTitle, setNewTitle] = useState("");

  const handleCreate = () => {
    if (newTitle.trim()) {
      onCreateBoard(newTitle.trim());
      setNewTitle("");
      setCreating(false);
    }
  };

  return (
    <div
      className={`flex-shrink-0 bg-gray-900 text-white transition-all duration-300 ${collapsed ? "w-14" : "w-56"}`}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between p-3 border-b border-gray-700">
          {!collapsed && <span className="text-sm font-semibold text-gray-300">Boards</span>}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 hover:bg-gray-700 rounded transition-colors"
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-2">
          {boards.map((board) => (
            <div
              key={board.id}
              className={`group flex items-center gap-2 px-3 py-2 cursor-pointer transition-colors ${
                board.id === activeBoardId ? "bg-gray-700" : "hover:bg-gray-800"
              }`}
              onClick={() => onSelectBoard(board.id)}
            >
              <LayoutGrid size={16} className="text-gray-400 flex-shrink-0" />
              {!collapsed && (
                <>
                  <span className="flex-1 text-sm truncate">{board.title}</span>
                  {boards.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteBoard(board.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-400 rounded transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </>
              )}
            </div>
          ))}

          {!collapsed && (
            <div className="px-3 pt-2">
              {creating ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Board title..."
                    className="w-full px-2 py-1.5 text-sm bg-gray-800 border border-gray-600 rounded outline-none focus:border-blue-400 placeholder-gray-500"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleCreate();
                      if (e.key === "Escape") {
                        setCreating(false);
                        setNewTitle("");
                      }
                    }}
                  />
                  <div className="flex gap-1">
                    <button
                      onClick={handleCreate}
                      className="px-2 py-1 text-xs bg-blue-600 hover:bg-blue-500 rounded transition-colors"
                    >
                      Add
                    </button>
                    <button
                      onClick={() => {
                        setCreating(false);
                        setNewTitle("");
                      }}
                      className="px-2 py-1 text-xs text-gray-400 hover:text-gray-300 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setCreating(true)}
                  className="flex items-center gap-1.5 w-full px-2 py-1.5 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors"
                >
                  <Plus size={16} />
                  Add board
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
