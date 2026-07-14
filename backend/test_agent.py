from app.agents.agent import intent_node

state = {
    "user_input": "I met Dr Sharma yesterday and discussed diabetes medicine.",
    "intent": "",
    "tool": "",
    "fields": {},
    "response": "",
}

result = intent_node(state)

print(result)