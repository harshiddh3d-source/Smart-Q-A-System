# Smart Q&A Assistant

## Overview

Smart Q&A Assistant is an AI-powered knowledge retrieval and question-answering system developed for hackathon submission. The platform combines Retrieval-Augmented Generation (RAG), Large Language Models (LLMs), and Internet Search to provide accurate, context-aware, and real-time responses.

Users can upload PDF documents, create a custom knowledge base, ask questions in natural language, and receive intelligent answers from both stored knowledge and live web sources.

---

## Problem Statement

Traditional search systems require users to manually browse documents and websites to find information. This process is time-consuming and inefficient.

Smart Q&A Assistant solves this problem by allowing users to:

* Upload knowledge documents
* Search information conversationally
* Receive AI-generated answers
* Access real-time web information
* Interact using voice commands

---

## Key Features

### AI-Powered Question Answering

* Gemini AI integration
* Context-aware responses
* Natural language understanding

### Retrieval-Augmented Generation (RAG)

* PDF document ingestion
* Knowledge chunking
* Semantic retrieval
* Context-based answering

### Internet Search Integration

* Tavily Search API
* Real-time information retrieval
* Current affairs and latest information support

### Knowledge Management

* Add knowledge manually
* Upload PDF files
* Edit knowledge
* Delete knowledge
* Search stored knowledge

### Voice Features

* Speech-to-Text
* Text-to-Speech
* Hands-free interaction

### Multilingual Support

* English
* Hindi

### Chat Management

* Chat history
* Saved conversations
* Rename chats
* Pin chats
* Share chats
* Delete chats

---

## Technology Stack

### Frontend

* Next.js
* React.js
* TypeScript
* Tailwind CSS

### Backend

* Node.js
* Express.js

### Database

* MySQL

### AI & Search

* Google Gemini API
* Tavily Search API

### Embeddings & Vector Search

* Xenova Transformers
* all-MiniLM-L6-v2 Embeddings
* ChromaDB Vector Store

---

## System Architecture

User

↓

Next.js Frontend

↓

Node.js + Express Backend

↓

RAG Retrieval Layer

↓

MySQL Knowledge Base

↓

ChromaDB Vector Store

↓

Gemini AI

↓

Final Answer

↓

User

Internet Search (Tavily) is used whenever relevant information is not available in the local knowledge base.

---

## Workflow

1. User uploads PDF or knowledge content.
2. Content is divided into chunks.
3. Embeddings are generated and stored.
4. User asks a question.
5. Relevant chunks are retrieved.
6. Gemini AI generates a context-aware answer.
7. If knowledge is unavailable, Tavily Search retrieves live information.
8. Final answer is displayed to the user.

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd Smart-QnA-System
```

### Backend Setup

```bash
cd backend
npm install
```

Create .env file:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
TAVILY_API_KEY=YOUR_TAVILY_API_KEY
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=smart_qna
```

Start Backend:

```bash
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## Screenshots

### Home Page

(Add Screenshot)

### Chat Interface

(Add Screenshot)

### Knowledge Manager

(Add Screenshot)

### PDF Upload

(Add Screenshot)

---

## Future Enhancements

* User Authentication
* Multiple Knowledge Bases
* Advanced Analytics Dashboard
* Team Collaboration
* Mobile Application
* OCR Support
* Image-Based Question Answering
* Advanced Citation System

---

## Results

The system successfully:

* Answers questions from uploaded PDFs
* Retrieves information using AI
* Supports real-time web search
* Provides multilingual responses
* Supports voice interaction
* Maintains chat history

---

## Team Members

* Harshiddh Kumar Sharma
* Team Members (Add Names)

---

## Conclusion

Smart Q&A Assistant demonstrates the effective integration of Artificial Intelligence, Retrieval-Augmented Generation, Vector Search, and Real-Time Web Search to create an intelligent knowledge assistant. The platform improves information accessibility, reduces search effort, and provides accurate context-aware answers through a modern conversational interface.
