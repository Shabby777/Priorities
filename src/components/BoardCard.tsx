"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Pencil, Trash2, Check, X } from "lucide-react";
import { Card } from "@/types/board";
import { useState } from "react";

interface BoardCardProps {
  card: Card;
  onUpdate: (listId: string, cardId: string, title: string, description: string, notes: string) => void;
  onDelete: (listId: string, cardId: string) => void;
  listId: string;
}

export function BoardCard({ card, onUpdate, onDelete, listId }: BoardCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: card.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(card.title);
  const [editDescription, setEditDescription] = useState(card.description);
  const [editNotes, setEditNotes] = useState(card.notes);

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(listId, card.id, editTitle.trim(), editDescription.trim(), editNotes.trim());
      setEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(card.title);
    setEditDescription(card.description);
    setEditNotes(card.notes);
    setEditing(false);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden transition-all duration-150 hover:shadow-md cursor-grab active:cursor-grabbing"
    >
      <div className="px-3 py-2.5">
        {editing ? (
          <div className="space-y-2">
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="w-full text-sm font-medium text-gray-900 bg-gray-50 rounded px-2 py-1 outline-none focus:ring-2 focus:ring-blue-200"
              autoFocus
            />
            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              placeholder="Add description (to-dos, details, etc.)..."
              rows={3}
              className="w-full text-sm text-gray-700 bg-gray-50 rounded px-2 py-1 outline-none focus:ring-2 focus:ring-blue-200 resize-none placeholder-gray-400"
            />
            <textarea
              value={editNotes}
              onChange={(e) => setEditNotes(e.target.value)}
              placeholder="Add notes..."
              rows={2}
              className="w-full text-xs text-gray-500 bg-gray-50 rounded px-2 py-1 outline-none focus:ring-2 focus:ring-blue-200 resize-none placeholder-gray-400"
            />
            <div className="flex gap-1">
              <button
                type="button"
                onClick={handleSave}
                className="p-1.5 text-green-600 hover:bg-green-50 rounded transition-colors"
              >
                <Check size={14} />
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="p-1.5 text-gray-400 hover:bg-gray-100 rounded transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        ) : (
          <>
            <div
              {...attributes}
              {...listeners}
              onClick={() => setEditing(true)}
              className="cursor-grab"
            >
              <h4 className="text-sm font-medium text-gray-900 leading-snug">{card.title}</h4>
              {card.description && (
                <p className="text-xs text-gray-600 mt-1 whitespace-pre-wrap line-clamp-3">{card.description}</p>
              )}
              {card.notes && (
                <p className="text-xs text-gray-400 mt-1 line-clamp-2">{card.notes}</p>
              )}
            </div>
            <div className="flex gap-0.5 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors"
              >
                <Pencil size={12} />
              </button>
              <button
                type="button"
                onClick={() => onDelete(listId, card.id)}
                className="p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
              >
                <Trash2 size={12} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
