"use client";

import { Board } from "@/types/board";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { BoardHeader } from "@/components/BoardHeader";
import { BoardSelector } from "@/components/BoardSelector";
import { BoardView } from "@/components/BoardView";
import { Plus } from "lucide-react";

const defaultBoard = () => {
  const id = crypto.randomUUID();
  return {
    id,
    title: "My Board",
    lists: [
      { id: crypto.randomUUID(), title: "To Do", cards: [] },
      { id: crypto.randomUUID(), title: "In Progress", cards: [] },
      { id: crypto.randomUUID(), title: "Done", cards: [] },
    ],
  };
};

export default function Home() {
  const [boards, setBoards] = useLocalStorage<Board[]>("boards", [defaultBoard()]);
  const [activeBoardId, setActiveBoardId] = useLocalStorage<string>("activeBoardId", boards[0]?.id ?? "");

  const activeBoard = boards.find((b) => b.id === activeBoardId) ?? boards[0];

  const handleSelectBoard = (id: string) => {
    setActiveBoardId(id);
  };

  const handleCreateBoard = (title: string) => {
    const newBoard = { id: crypto.randomUUID(), title, lists: [] };
    const updatedBoards = [...boards, newBoard];
    setBoards(updatedBoards);
    setActiveBoardId(newBoard.id);
  };

  const handleDeleteBoard = (id: string) => {
    const updatedBoards = boards.filter((b) => b.id !== id);
    setBoards(updatedBoards);
    if (activeBoardId === id && updatedBoards.length > 0) {
      setActiveBoardId(updatedBoards[0].id);
    }
  };

  const handleRenameBoard = (title: string) => {
    setBoards(boards.map((b) => (b.id === activeBoardId ? { ...b, title } : b)));
  };

  const handleAddList = (boardId: string, title: string) => {
    setBoards(
      boards.map((b) =>
        b.id === boardId
          ? { ...b, lists: [...b.lists, { id: crypto.randomUUID(), title, cards: [] }] }
          : b
      )
    );
  };

  const handleDeleteList = (boardId: string, listId: string) => {
    setBoards(
      boards.map((b) =>
        b.id === boardId ? { ...b, lists: b.lists.filter((l) => l.id !== listId) } : b
      )
    );
  };

  const handleUpdateListTitle = (boardId: string, listId: string, title: string) => {
    setBoards(
      boards.map((b) =>
        b.id === boardId
          ? { ...b, lists: b.lists.map((l) => (l.id === listId ? { ...l, title } : l)) }
          : b
      )
    );
  };

  const handleReorderLists = (boardId: string, lists: Board["lists"]) => {
    setBoards(boards.map((b) => (b.id === boardId ? { ...b, lists } : b)));
  };

  const handleAddCard = (boardId: string, listId: string, title: string, description: string) => {
    setBoards(
      boards.map((b) =>
        b.id === boardId
          ? {
              ...b,
              lists: b.lists.map((l) =>
                l.id === listId
                  ? { ...l, cards: [...l.cards, { id: crypto.randomUUID(), title, description, notes: "", createdAt: Date.now() }] }
                  : l
              ),
            }
          : b
      )
    );
  };

  const handleUpdateCard = (boardId: string, listId: string, cardId: string, title: string, description: string, notes: string) => {
    setBoards(
      boards.map((b) =>
        b.id === boardId
          ? {
              ...b,
              lists: b.lists.map((l) =>
                l.id === listId
                  ? {
                      ...l,
                      cards: l.cards.map((c) => (c.id === cardId ? { ...c, title, description, notes } : c)),
                    }
                  : l
              ),
            }
          : b
      )
    );
  };

  const handleDeleteCard = (boardId: string, listId: string, cardId: string) => {
    setBoards(
      boards.map((b) =>
        b.id === boardId
          ? {
              ...b,
              lists: b.lists.map((l) =>
                l.id === listId ? { ...l, cards: l.cards.filter((c) => c.id !== cardId) } : l
              ),
            }
          : b
      )
    );
  };

  const handleReorderCards = (boardId: string, listId: string, cards: Board["lists"][number]["cards"]) => {
    setBoards(
      boards.map((b) =>
        b.id === boardId
          ? { ...b, lists: b.lists.map((l) => (l.id === listId ? { ...l, cards } : l)) }
          : b
      )
    );
  };

  if (!activeBoard) return null;

  return (
    <main className="h-screen flex flex-col bg-blue-600">
      <header className="flex-shrink-0 bg-black/20 px-4 py-2.5 flex items-center gap-3">
        <BoardHeader title={activeBoard.title} onRename={handleRenameBoard} />
      </header>

      <div className="flex-1 flex overflow-hidden">
        <BoardSelector
          boards={boards}
          activeBoardId={activeBoardId}
          onSelectBoard={handleSelectBoard}
          onCreateBoard={handleCreateBoard}
          onDeleteBoard={handleDeleteBoard}
        />

        <BoardView
          board={activeBoard}
          onAddList={handleAddList}
          onDeleteList={handleDeleteList}
          onUpdateListTitle={handleUpdateListTitle}
          onReorderLists={handleReorderLists}
          onAddCard={handleAddCard}
          onUpdateCard={handleUpdateCard}
          onDeleteCard={handleDeleteCard}
          onReorderCards={handleReorderCards}
        />
      </div>
    </main>
  );
}
