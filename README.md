# Nikhil Jangid | Portfolio
> Software engineering, backend and full-stack projects, and a current focus on learning AI Engineering.

An editorial portfolio with warm light and dark themes, an interactive portrait, real project interface previews, expandable build notes, and Nikhil's AI portfolio guide, a portfolio assistant grounded in documented experience.

Local preview: [http://localhost:8080/](http://localhost:8080/).

---

## ⚡ Key Features
- **Editorial design**: Responsive layouts, serif headings, a persisted theme preference, and a compact footer.
- **AI Portfolio Guide**: A context-aware chatbot helper integrated with Google's Gemini API to query project facts, stats, work history, or respond to custom prompts with smart offline fallbacks.
- **Featured work**: Real screenshots of Document Q&A and Flyeng Career, with demo links and native expandable build notes.
- **Interactive Command Palette**: Open with `Ctrl + K` or `Cmd + K` to search and jump to sections instantly.
- **Interactive portrait**: Cursor tilt and a reversible personal card, with keyboard, touch, and reduced-motion support.
- **Toolkit and learning**: Backend, interface, AI and development tools, plus current learning in MCP, Python, LangChain, tool calling and RAG evaluation.
- **Honest project scope**: Learning projects with implementation details and next steps, without invented adoption or production-scale claims.

---

## 🛠 Tech Stack

- **Core**: React.js, Vite, TypeScript
- **Styling & UI**: Tailwind CSS, Framer Motion (for smooth micro-animations and entrance transitions), lucide-react
- **Assistant**: Local knowledge responses and an optional server-side Gemini integration; model configured through the environment.
- **State & Layout**: shadcn/ui components, custom hooks

---

## 🚀 Getting Started Locally

To spin up this portfolio on your local machine, follow these steps:

### 1. Clone the Repository
```bash
git clone https://github.com/nikhiljangid120/Nikhil-Jangid-Portfolio.git
```

### 2. Enter the Directory
```bash
cd Nikhil-Jangid-Portfolio
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Set Up Environment (Optional)
The AI portfolio guide's replies require a Gemini API key. Create a `.env` file in the project root (or set the variable in your Vercel dashboard):
```bash
GEMINI_API_KEY=your-gemini-api-key-here
```
Without a key, the chatbot automatically falls back to built-in local responses.

### 5. Run the Dev Server
```bash
npm run dev
```
The app will run locally at [http://localhost:8080/](http://localhost:8080/).

---

## 📦 Build for Production

To bundle the application for production:
```bash
npm run build
```
The built assets will be generated in the `dist` directory.

## Portfolio assistant

Nikhil's AI portfolio guide answers documented portfolio questions locally, remembers the last topic, handles multi-part questions, and provides suggested follow-ups and clickable links. Complex or unfamiliar questions can use the same-origin `/api/chat` endpoint.

For live AI, copy `.env.example` to `.env.local` and configure **GEMINI_API_KEY** on the server. **GEMINI_MODEL** selects the model. Restart Vite after changing environment settings. On Vercel, configure the same server environment variables; `api/chat.ts` is the serverless endpoint. Other static hosts need a compatible server for this route; local portfolio answers continue to work without one. Never use `VITE_GEMINI_API_KEY`: Vite embeds variables with that prefix in client bundles.

The endpoint bounds inputs and conversation history, uses a request timeout, and applies a per-instance request limit. A shared rate limiter should be used if deploying across many server instances. No live provider calls are needed for the automated tests.

## Editorial portfolio

The active page is src/components/EditorialPortfolio.tsx, with scoped styles in editorial-portfolio.css. A warm light palette, optional persisted dark theme, serif headings and compact numbered sections replace the earlier full-screen presentation. The portrait is intentionally small. No 3D scene or animation runtime is loaded by the homepage.

RAG Document Q&A and Flyeng are featured as learning projects, with native expandable case notes. Older AI API apps are grouped under Earlier experiments. Project scope and unpublished evaluation/scale evidence are stated without claims of production readiness. The AI portfolio guide includes the same AI-assisted authorship context and does not invent a code provenance breakdown.

Experience details, project notes, keyboard navigation, the resume PDF, email copy feedback and the assistant work across desktop and mobile. Theme persistence gracefully handles unavailable local storage. The assistant requires the same server API configuration documented above for live synthesis.

Reference reviewed: https://nikhilwho.in/ — its compact introduction, clear experience and project hierarchy inspired the direction. This implementation uses an original layout, copy, typography and visual treatment.
