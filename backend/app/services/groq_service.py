from importlib import import_module

from app.core.config import GROQ_API_KEY

try:
    ChatGroq = import_module("langchain_groq").ChatGroq
except ModuleNotFoundError as exc:
    if exc.name != "langchain_groq":
        raise
    raise ImportError(
        "Missing dependency 'langchain-groq'. Install it with: pip install langchain-groq"
    ) from exc

llm = ChatGroq(
    api_key=GROQ_API_KEY,
    model="openai/gpt-oss-120b",
    temperature=0
)