# 🚀 Custom React Utility Workspace

A modern, high-performance web dashboard built with React and Tailwind CSS. This workspace consolidates two core engineering utilities into a unified client-side application.

## 🛠️ Included Utilities

### 1. Cryptographic String Generator
- Generates high-entropy random alphanumeric strings (e.g., `fGp7yuuzEE3A`).
- Utilizes React's **useState**, **useCallback**, and **useEffect** hooks to handle instant, memory-efficient string calculations.
- Perfect for generating secure temporary passwords, session tokens, or unique database tracking keys.

### 2. Live Language Translator
- Translates input English text seamlessly into multiple target global languages (Spanish, French, Hindi, Japanese, etc.).
- Communicates asynchronously via asynchronous `fetch` protocols with the **google-translate112** engine hosted on RapidAPI.

---

## 💻 Tech Stack
- **Library:** React (Vite bundler)
- **Styling:** Tailwind CSS (Responsive dark-mode UI)
- **Routing:** Client-side navigation via `react-router-dom`
- **Data Fetching:** Native Browser Fetch API & RapidAPI Gateway

---

## ⚙️ Installation & Setup

To run this workspace locally, follow these steps:

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
Install dependencies:

Bash
npm install
Boot up the local Vite development server:

Bash
npm run dev