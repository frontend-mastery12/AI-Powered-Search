    
![Homepage Screenshot](https://github.com/frontend-mastery12/AI-Powered-Search/blob/1bd6a8f99acd830dcf790ea39fd361486301201f/AI%20Search%20App.png)

# 🔍 Build a Free AI-Powered Search App in React — No Backend, Unlimited API (2026)

## Overview

Build a fully functional **AI-powered search application** from scratch using **React** and the **OpenRouter API** — with **zero backend required**. Learn how to integrate real-time streaming AI responses directly in the frontend, implement a premium glassmorphism UI, and optimize UX with skeleton loaders and debounced input handling.

---

## ✨ Key Features

### 🤖 Real-Time AI Streaming
- **OpenRouter API Integration** — Access powerful LLMs (GPT-4o-mini and others) through a single free API gateway
- **Server-Sent Events (SSE)** — Responses stream chunk-by-chunk, creating a smooth live typing effect
- **AbortController Support** — Cancels any in-flight request when a new query is triggered
- **No Backend Required** — API calls are made directly from the frontend using `VITE_OPENROUTER_API_KEY`

### 🎨 Premium Glassmorphism UI
- **Translucent Card Design** — Blurred backgrounds, white borders, and high-contrast gradients
- **Dynamic Textarea Input** — Multi-line input that wraps long text and auto-clears on generation
- **Scrollable Results Area** — Final AI response rendered in a clean, contained display panel
- **Fade-In Animations** — CSS keyframe transitions for a polished, modern feel

### ⏳ Deliberate Shimmer Skeleton Loader
- **2-Second Loading State** — Forced shimmer effect before streaming begins to showcase the "thinking" process
- **Skeleton Placeholder UI** — Animated shimmer blocks mimic the final content layout
- **Enhanced Perceived Value** — Deliberate delay makes the AI response feel premium and considered

### 🎯 Controlled Generation Flow
- **Manual Trigger** — "Generate" button or `Enter` key press initiates the request
- **Reduces Unnecessary API Calls** — No auto-search or debounce; user controls when to generate
- **Field Auto-Reset** — Input textarea clears automatically once the AI begins responding
- **Loading → Streaming → Complete** — Clear, predictable state transitions throughout

### 🧩 Clean Component Architecture
- **Custom Hook** — `useAISearch` encapsulates all streaming, loading, and state logic
- **Separation of Concerns** — Components, hooks, and utilities in dedicated folders
- **React Hooks Throughout** — `useState`, `useEffect`, `useRef` used across functional components
- **Vite Build Tool** — Fast dev server and optimized production builds

---

## 🛠 Technologies Used

| Technology | Purpose |
|-----------|---------|
| **React JS** | Component-based UI architecture |
| **Vite** | Fast development server and build tool |
| **Tailwind CSS** | Glassmorphism layout and responsive styling |
| **OpenRouter API** | Free multi-model AI gateway for LLM completions |
| **CSS Keyframes** | Shimmer skeleton and fade-in animations |
| **React Icons** | UI icons for buttons and decorative elements |

---

## 📁 Folder Structure

```
📦 Project Root
│
└── 🗂 src/
    ├── components/
    │   └── SearchBar.jsx        # Main input + generate button UI
    ├── hooks/
    │   └── useAISearch.js       # Streaming logic, loading state, AbortController
    ├── App.jsx                  # Root component
    └── main.jsx                 # React entry point
```

---

## ⚙️ Core Functionality Flow

```
User Types Query
      ↓
Clicks "Generate" or presses Enter
      ↓
2-Second Shimmer Skeleton (Loading State)
      ↓
Input Field Auto-Clears
      ↓
Fetch Request → OpenRouter API (SSE Stream)
      ↓
useAISearch Hook Parses Chunks → Updates result state
      ↓
Response Renders Word-by-Word in UI
      ↓
Stream Closes → Final Response Displayed
```

---

## 🔐 Setup & Environment

### 1. Clone the Repository
```bash
git clone https://github.com/frontend-mastery12/AI-Powered-Search.git
cd <AI-Powered-Search>
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variable
Create a `.env` file in the project root:
```env
VITE_OPENROUTER_API_KEY=your_openrouter_api_key_here
```

> 🔑 Get your **free API key** at [openrouter.ai](https://openrouter.ai)

### 4. Start Development Server
```bash
npm run dev
```

---

## 🎯 Learning Outcomes

### ⚡ Streaming & API Integration
- Call an AI API directly from React with no backend proxy
- Parse Server-Sent Events (SSE) in the browser using `ReadableStream` and `TextDecoder`
- Handle streaming chunks and append them to UI state in real-time
- Use `AbortController` to cancel fetch requests and prevent race conditions

### 🎨 Frontend & UX Patterns
- Build a glassmorphism UI with Tailwind CSS utility classes
- Create a shimmer skeleton loader using CSS keyframe animations
- Design a controlled form flow with manual generation trigger
- Handle loading, streaming, and error states cleanly in every async action

### 🧠 React Architecture
- Build and consume a custom hook (`useAISearch`) for reusable AI logic
- Manage complex UI states: `idle → loading → streaming → complete`
- Use `useRef` to persist AbortController across renders without triggering re-renders
- Structure a scalable React project with components, hooks, and utils separation

### 🌐 Real-World Patterns
- Integrate a third-party AI gateway (OpenRouter) for multi-model access
- Secure API keys using Vite environment variables
- Build a frontend-only AI app with no server infrastructure required
- Mimic ChatGPT-style streaming UX in a custom React component

---

## 📽 Watch the Tutorial

🎥 **YouTube:** *(https://youtu.be/vYZO2WYDL8c)*

---

## 👨‍💻 Author

**Frontend Mastery**
GitHub: [frontend-mastery12](https://github.com/frontend-mastery12)

---

> ⭐ If this project helped you, please consider giving it a star — it helps others find it too!
