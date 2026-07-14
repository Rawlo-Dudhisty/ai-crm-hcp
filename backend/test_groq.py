from app.services.groq_service import llm

response = llm.invoke("Say hello")

print(response.content)