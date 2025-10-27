# 💬 Gemini AI Chat — Next.js + Google GenAI Demo

A simple yet elegant **AI chat interface** built with **Next.js 14**, **Tailwind CSS**, and **Google's Gemini 2.5 Flash** model.  
This project demonstrates how to integrate Gemini's Chat API in a modern React app using serverless API routes.

> 📘 This project was created as part of a hands-on tutorial by **Arinze**, showing how to build a Gemini-powered chat app step-by-step with Next.js.

---

## 🚀 Features

- ⚡ **Next.js App Router** setup with clean `/api/ai/chat` endpoint  
- 🤖 **Google GenAI SDK** integration (`@google/genai`)  
- 💬 Persistent chat UI with role-based styling (user/model)  
- 🌙 **Dark-mode** minimalist design using TailwindCSS  
- 🧩 TypeScript-first project structure  
- 🔐 `.env.local.example` included for quick setup

---

## 🧰 Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org) (App Router)  
- **Language:** TypeScript  
- **Styling:** Tailwind CSS  
- **Icons:** [Lucide React](https://lucide.dev/)  
- **AI SDK:** [@google/genai](https://www.npmjs.com/package/@google/genai)

---

## ⚙️ Setup

Clone the repo and install dependencies:

```bash
git clone https://github.com/ZestArinze/gemini-chat-tutorial.git
cd gemini-chat-tutorial
npm install
```

### 1. Configure environment variables

Create a `.env.local` file based on the example:

```bash
cp .env.local.example .env.local
```

Then open it and set your Gemini API key:

```
GEMINI_API_KEY=your_google_genai_api_key
```

> Get your API key from the [Google AI Studio](https://aistudio.google.com/app/apikey).

---

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the chat app.

---

## 🧠 How It Works

- The chat UI (`app/page.tsx`) sends user messages to  
  `/api/ai/chat` — a serverless route handler.  
- The handler uses the Gemini SDK to send messages and return responses.  
- Chat history is preserved locally in the frontend for a seamless experience.

```
app/
├─ api/
│  └─ ai/
│     └─ chat/
│        └─ route.ts    # Gemini API handler
├─ ai-chat/
│  └─ page.tsx          # Chat interface
└─ types/
   └─ ai.ts             # Shared types
```

---

## 🧾 Example `.env.local.example`

```bash
# Gemini API key from Google AI Studio
GEMINI_API_KEY=your_google_genai_api_key
```

---

## 🧾 License

This project is open-sourced under the [MIT License](LICENSE).

---

## 🌟 About This Tutorial

This repository accompanies a tutorial by **Arinze**, aimed at helping developers quickly learn how to build an AI-powered chat application using **Next.js** and **Google's Gemini 2.5 Flash** model.  
It's designed to be simple, clean, and easy to extend into your own AI projects.

---

**Author:** [Arinze](https://github.com/ZestArinze)  
**Built with ❤️ using Next.js + Gemini**
