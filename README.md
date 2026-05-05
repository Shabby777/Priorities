# Priorities

A clean, minimal web app for sorting and managing what matters most in your life. Drag to reorder, edit inline, and persist everything locally.

![Priorities Screenshot](https://via.placeholder.com/800x400?text=Priorities+App)

## Features

- **Add priorities** with optional notes
- **Drag-and-drop** reordering with numbered ranking
- **Inline editing** with save and cancel
- **Delete** priorities with one click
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

1. **Add a priority:** Click the "Add a new priority..." input, type a title, optionally add notes, and click **Add**.
2. **Reorder:** Drag the grip handle (⋮⋮) on any priority card to rearrange your list.
3. **Edit:** Hover over a priority and click the pencil icon to modify the title or notes.
4. **Delete:** Hover over a priority and click the trash icon to remove it.
5. **Persist:** Everything is saved automatically to your browser's localStorage.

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
│   │   ├── layout.tsx        # Root layout and metadata
│   │   ├── page.tsx          # Main page with priority state
│   │   └── globals.css       # Global styles and animations
│   ├── components/
│   │   ├── AddPriority.tsx   # Form to add new priorities
│   │   ├── PriorityItem.tsx  # Draggable priority card
│   │   └── PriorityList.tsx  # Drag-and-drop list container
│   ├── hooks/
│   │   └── useLocalStorage.ts # localStorage persistence hook
│   └── types/
│       └── priority.ts       # TypeScript type definitions
├── public/                   # Static assets
├── package.json
└── tsconfig.json
```

## License

MIT -- feel free to use, modify, and share.
