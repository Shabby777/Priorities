"use client";

import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, horizontalListSortingStrategy } from "@dnd-kit/sortable";
import { BoardList } from "./BoardList";
import { AddList } from "./AddList";
import { Board, Card, List } from "@/types/board";

interface BoardViewProps {
  board: Board;
  onAddList: (boardId: string, title: string) => void;
  onDeleteList: (boardId: string, listId: string) => void;
  onUpdateListTitle: (boardId: string, listId: string, title: string) => void;
  onReorderLists: (boardId: string, lists: List[]) => void;
  onAddCard: (boardId: string, listId: string, title: string, description: string) => void;
  onUpdateCard: (boardId: string, listId: string, cardId: string, title: string, description: string, notes: string) => void;
  onDeleteCard: (boardId: string, listId: string, cardId: string) => void;
  onReorderCards: (boardId: string, listId: string, cards: Card[]) => void;
}

export function BoardView({
  board,
  onAddList,
  onDeleteList,
  onUpdateListTitle,
  onReorderLists,
  onAddCard,
  onUpdateCard,
  onDeleteCard,
  onReorderCards,
}: BoardViewProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = board.lists.findIndex((l) => l.id === active.id);
    const newIndex = board.lists.findIndex((l) => l.id === over.id);
    onReorderLists(board.id, arrayMove(board.lists, oldIndex, newIndex));
  };

  return (
    <div className="flex-1 overflow-x-auto overflow-y-hidden">
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={board.lists.map((l) => l.id)} strategy={horizontalListSortingStrategy}>
          <div className="flex gap-4 p-6 h-full items-start">
            {board.lists.map((list) => (
              <BoardList
                key={list.id}
                list={list}
                onUpdateListTitle={(listId, title) => onUpdateListTitle(board.id, listId, title)}
                onDeleteList={(listId) => onDeleteList(board.id, listId)}
                onAddCard={(listId, title, description) => onAddCard(board.id, listId, title, description)}
                onUpdateCard={(listId, cardId, title, description, notes) => onUpdateCard(board.id, listId, cardId, title, description, notes)}
                onDeleteCard={(listId, cardId) => onDeleteCard(board.id, listId, cardId)}
                onReorderCards={(listId, cards) => onReorderCards(board.id, listId, cards)}
              />
            ))}
            <AddList onAdd={(title) => onAddList(board.id, title)} />
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
