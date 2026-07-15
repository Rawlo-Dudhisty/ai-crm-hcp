# AI CRM - HCP Interaction Management System

An AI-powered Customer Relationship Management (CRM) system for Healthcare Professionals (HCPs). This application enables medical representatives to log doctor interactions using natural language. The AI automatically extracts structured information, fills interaction forms, searches HCP records, generates summaries, and stores interactions in PostgreSQL.

---

## Features

- AI-powered interaction logging
- Automatic form filling using Natural Language Processing
- Edit interaction fields using AI
- Search Healthcare Professionals (HCP)
- AI-generated interaction summary
- Save interactions to PostgreSQL
- Responsive React dashboard
- FastAPI REST APIs
- LangGraph-based AI workflow
- Groq LLM integration

---

## Tech Stack

Frontend

- React.js
- TypeScript
- Material UI
- Axios

Backend

- FastAPI
- Python
- SQLAlchemy
- Pydantic

Database

- PostgreSQL

AI Technologies

- Groq Llama 3.3 70B
- LangGraph
- LangChain

---

## Project Structure


AI-CRM-HCP/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── agents/
│   │   ├── tools/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── database/
│   │   └── main.py
│   │
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.tsx
│   │
│   └── package.json
│
└── README.md



## Installation

### Clone Repository

```bash
git clone <repository-url>
cd ai-crm-hcp
```

---

## Backend Setup

```bash
cd backend

python -m venv venv

# Windows
venv\Scripts\activate

pip install -r requirements.txt
```

Create a `.env` file:


DATABASE_URL=postgresql://username:password@localhost:5432/AI_CRM
GROQ_API_KEY=YOUR_GROQ_API_KEY


Run the backend:

```bash
uvicorn app.main:app --reload
```

Backend URL: http://127.0.0.1:8000

Swagger Documentation: http://127.0.0.1:8000/docs

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend URL: `http://localhost:5173`

---

## AI Workflow

```
User Prompt
      │
      ▼
FastAPI API
      │
      ▼
LangGraph Supervisor
      │
      ├───────────────┐
      ▼               ▼
Fill Form        Edit Field
      │               │
      ▼               ▼
Search HCP      Generate Summary
      │
      ▼
Save Interaction
      │
      ▼
PostgreSQL
```

---

## API Endpoints

### Chat

```
POST /chat
```

### HCP

```
POST /hcps
GET /hcps
GET /hcps/search/{name}
```

### Interactions

```
POST /interactions
GET /interactions
GET /interactions/{id}
```

---

## Sample Prompt

```
Yesterday I met Dr Sharma at Apollo Hospital.

We discussed diabetes medicine and clinical trial results.

The doctor showed positive interest and requested additional brochures.

Follow up after two weeks.
```

---

## Screenshots

- Dashboard
- AI Chat Assistant
- Interaction Form
- PostgreSQL Database
- Swagger API

(Add screenshots here if available.)

---

## Future Enhancements

- Voice-to-text interaction logging
- Authentication & authorization
- Dashboard analytics
- File upload support
- Email reminders
- Calendar integration

---

## Author

**Rawlo Dudhisty**

B.Tech Computer Science & Engineering

Full Stack Developer | AI Enthusiast

---

## License

This project is developed for educational and internship assignment purposes.