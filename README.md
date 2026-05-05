# Priorities

A Kanban-style board app for organizing what matters most. Create multiple boards, manage lists and cards, drag to reorder, edit inline, and persist everything locally.

## Features

- **Multiple boards** -- create and switch between different boards for different contexts
- **Lists & cards** -- organize priorities into customizable lists (e.g., To Do, In Progress, Done)
- **Drag-and-drop** reordering of both lists and cards with numbered ranking
- **Inline editing** for board titles, list titles, and card titles/notes with save and cancel
- **Delete** boards, lists, and cards with one click
- **Persistent storage** -- your data stays in your browser via localStorage
- **Clean, minimal UI** with smooth animations

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ installed
- npm, pnpm, yarn, or bun (npm is used by default)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/Priorities.git
   cd Priorities
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm start
```

## How to Use

1. **Create a board:** Click the "+" button in the board selector sidebar, enter a title, and press Enter.
2. **Switch boards:** Click any board name in the sidebar to switch to it.
3. **Add a list:** Click "Add a list" at the right end of the board view, enter a title, and press Enter.
4. **Add a card:** Click "Add a card" at the bottom of any list, enter a title, and press Enter.
5. **Reorder lists:** Drag the grip handle on any list header to rearrange columns.
6. **Reorder cards:** Drag the grip handle on any card to move it within a list.
7. **Edit:** Click the pencil icon on any board title, list title, or card to modify inline.
8. **Delete:** Click the trash icon on any board, list, or card to remove it.
9. **Persist:** Everything is saved automatically to your browser's localStorage.

## Tech Stack

- [Next.js 16](https://nextjs.org/) -- React framework with App Router
- [TypeScript](https://www.typescriptlang.org/) -- Type-safe JavaScript
- [Tailwind CSS](https://tailwindcss.com/) -- Utility-first CSS framework
- [dnd-kit](https://dndkit.com/) -- Accessible drag-and-drop library
- [lucide-react](https://lucide.dev/) -- Beautiful icon library

## Project Structure

```
Priorities/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout and metadata
│   │   ├── page.tsx            # Main page with board state management
│   │   └── globals.css         # Global styles and animations
│   ├── components/
│   │   ├── AddCard.tsx         # Form to add new cards to a list
│   │   ├── AddList.tsx         # Form to add new lists to a board
│   │   ├── BoardCard.tsx       # Draggable card component
│   │   ├── BoardHeader.tsx     # Board title with inline rename
│   │   ├── BoardList.tsx       # Draggable list container with cards
│   │   ├── BoardSelector.tsx   # Sidebar for switching/creating boards
│   │   └── BoardView.tsx       # Board canvas with lists and drag context
│   ├── hooks/
│   │   └── useLocalStorage.ts  # localStorage persistence hook
│   └── types/
│       └── board.ts            # TypeScript types for Board, List, Card
├── public/                     # Static assets
├── package.json
└── tsconfig.json
```

## License

MIT -- feel free to use, modify, and share.
