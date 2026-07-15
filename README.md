# 🏥 AI CRM - Healthcare Professional (HCP) Interaction Management System

An AI-powered Customer Relationship Management (CRM) system for Healthcare Professionals (HCPs). This application enables medical representatives to log doctor interactions using natural language. The AI automatically extracts structured information, fills interaction forms, edits fields, searches HCP records, generates summaries, and stores interactions in PostgreSQL.

---

## 🚀 Features

- 🤖 AI-powered interaction logging
- 📝 Automatic interaction form filling using Natural Language Processing
- ✏️ Edit interaction details using AI
- 🔍 Search Healthcare Professionals (HCPs)
- 📄 AI-generated interaction summaries
- 💾 Save interactions to PostgreSQL
- 📊 Responsive React dashboard
- ⚡ FastAPI REST APIs
- 🧠 LangGraph-based workflow
- 🚀 Groq Llama 3.3 integration
- 📚 Swagger API documentation

---

## 🛠️ Tech Stack

### Frontend

- React.js
- TypeScript
- Material UI (MUI)
- Axios

### Backend

- FastAPI
- Python
- SQLAlchemy
- Pydantic

### Database

- PostgreSQL

### AI & NLP

- LangGraph
- LangChain
- Groq (Llama 3.3 70B)

### Tools

- Git
- GitHub
- pgAdmin 4
- Visual Studio Code

---

## 🏗️ System Architecture

```text
                    React Frontend
                           │
                           │ Axios
                           ▼
                     FastAPI Backend
                           │
                           ▼
                  LangGraph Supervisor
                           │
        ┌──────────┬──────────┬──────────┬──────────┐
        │          │          │          │          │
        ▼          ▼          ▼          ▼          ▼
   Fill Form   Edit Field  Search HCP  Summary   Save Data
        │
        ▼
 PostgreSQL Database
```

---

## 📁 Project Structure

```text
AI-CRM-HCP/
│
├── backend/
│   ├── app/
│   │   ├── agents/
│   │   ├── api/
│   │   ├── database/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── tools/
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
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/ai-crm-hcp.git

cd ai-crm-hcp
```

---

### 2. Backend Setup

Create a virtual environment.

```bash
python -m venv venv
```

Activate it.

#### Windows

```bash
venv\Scripts\activate
```

#### Linux / macOS

```bash
source venv/bin/activate
```

Install dependencies.

```bash
pip install -r requirements.txt
```

---

### 3. Configure Environment Variables

Create a `.env` file.

```env
DATABASE_URL=postgresql://username:password@localhost:5432/AI_CRM

GROQ_API_KEY=YOUR_GROQ_API_KEY
```

---

### 4. Run the Backend

```bash
uvicorn app.main:app --reload
```

Backend:

```text
http://127.0.0.1:8000
```

Swagger:

```text
http://127.0.0.1:8000/docs
```

---

### 5. Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

## 🤖 AI Workflow

The AI Assistant understands natural language and routes requests using LangGraph.

Supported actions include:

- Fill Interaction Form
- Edit Interaction Fields
- Search HCP
- Generate Summary
- Save Interaction

---

## 📌 API Endpoints

### Chat API

```text
POST /chat
```

### HCP API

```text
POST /hcps
GET /hcps
GET /hcps/search/{name}
```

### Interaction API

```text
POST /interactions
GET /interactions
GET /interactions/{id}
```

---

## 💬 Example Prompt

```text
Yesterday I met Dr Sharma at Apollo Hospital.

We discussed diabetes medicine and clinical trial results.

The doctor showed positive interest and requested additional brochures.

Follow up after two weeks.
```

The AI automatically extracts:

- HCP Name
- Interaction Type
- Discussion
- Sentiment
- Outcome
- Follow-up
- Summary

---

## 📸 Screenshots

Add screenshots here.

- Dashboard
- AI Assistant
- Interaction Form
- PostgreSQL Database
- Swagger Documentation

---

## 🔮 Future Enhancements

- Voice-to-Text Interaction Logging
- Authentication & Authorization
- Analytics Dashboard
- Calendar Integration
- Email Notifications
- Mobile Responsive Design
- File Upload Support

---

## 👨‍💻 Author

Rawlo Dudhisty

B.Tech – Computer Science & Engineering

Full Stack Developer | AI Enthusiast

- GitHub: [https://github.com/YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- LinkedIn: [https://linkedin.com/in/YOUR_LINKEDIN](https://linkedin.com/in/YOUR_LINKEDIN)

---

## 📄 License

This project was developed for educational and internship assignment purposes.

---

⭐ If you found this project useful, consider giving it a star.
