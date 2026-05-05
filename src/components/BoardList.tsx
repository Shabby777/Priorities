"use client";

import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Pencil, Trash2, Check, X } from "lucide-react";
import { BoardCard } from "./BoardCard";
import { AddCard } from "./AddCard";
import { Card, List } from "@/types/board";
import { useState } from "react";

interface BoardListProps {
  list: List;
  onUpdateListTitle: (listId: string, title: string) => void;
  onDeleteList: (listId: string) => void;
  onAddCard: (listId: string, title: string, description: string) => void;
  onUpdateCard: (listId: string, cardId: string, title: string, description: string, notes: string) => void;
  onDeleteCard: (listId: string, cardId: string) => void;
  onReorderCards: (listId: string, cards: Card[]) => void;
}

export function BoardList({
  list,
  onUpdateListTitle,
  onDeleteList,
  onAddCard,
  onUpdateCard,
  onDeleteCard,
  onReorderCards,
}: BoardListProps) {
  const [editingTitle, setEditingTitle] = useState(false);
  const [editTitle, setEditTitle] = useState(list.title);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = list.cards.findIndex((c) => c.id === active.id);
    const newIndex = list.cards.findIndex((c) => c.id === over.id);
    onReorderCards(list.id, arrayMove(list.cards, oldIndex, newIndex));
  };

  const handleSaveTitle = () => {
    if (editTitle.trim()) {
      onUpdateListTitle(list.id, editTitle.trim());
      setEditingTitle(false);
    }
  };

  return (
    <div className="w-[280px] flex-shrink-0 bg-gray-100 rounded-xl shadow-sm overflow-hidden flex flex-col max-h-full">
      <div className="flex items-center justify-between px-3 py-2.5">
        {editingTitle ? (
          <div className="flex items-center gap-1 flex-1">
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="flex-1 px-2 py-0.5 text-sm font-semibold text-gray-900 bg-white border border-blue-300 rounded outline-none focus:ring-2 focus:ring-blue-400"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSaveTitle();
                if (e.key === "Escape") {
                  setEditTitle(list.title);
                  setEditingTitle(false);
                }
              }}
            />
            <button onClick={handleSaveTitle} className="p-1 text-green-600 hover:bg-green-100 rounded transition-colors">
              <Check size={14} />
            </button>
            <button
              onClick={() => {
                setEditTitle(list.title);
                setEditingTitle(false);
              }}
              className="p-1 text-gray-400 hover:bg-gray-200 rounded transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        ) : (
          <>
            <button
              onClick={() => {
                setEditingTitle(true);
                setEditTitle(list.title);
              }}
              className="flex-1 text-left text-sm font-semibold text-gray-700 hover:text-gray-900 truncate transition-colors"
            >
              {list.title}
              <span className="ml-2 text-xs font-normal text-gray-400">{list.cards.length}</span>
            </button>
            <button
              onClick={() => onDeleteList(list.id)}
              className="p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors opacity-0 group-hover:opacity-100"
            >
              <Trash2 size={14} />
            </button>
          </>
        )}
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={list.cards.map((c) => c.id)} strategy={verticalListSortingStrategy}>
          <div className="flex-1 overflow-y-auto px-2 pb-2 space-y-2 min-h-0">
            {list.cards.map((card) => (
              <BoardCard
                key={card.id}
                card={card}
                listId={list.id}
                onUpdate={onUpdateCard}
                onDelete={onDeleteCard}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <div className="px-2 pb-2">
        <AddCard listId={list.id} onAdd={onAddCard} />
      </div>
    </div>
  );
}
