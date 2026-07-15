import json
import re

from app.services.groq_service import llm
from app.agents.state import AgentState


SYSTEM_PROMPT = """
You are an AI CRM Supervisor Agent.

Your job is to decide which tool should be executed.

Available tools:

1. fill_form
2. edit_field
3. search_hcp
4. save_interaction
5. summarize

Always return ONLY valid JSON.

Examples

User:
I met Dr Sharma yesterday and discussed diabetes medicine.

{
    "tool":"fill_form",
    "fields":{
        "hcp_name":"Dr Sharma",
        "interaction_type":"Meeting",
        "discussion":"Diabetes medicine"
    }
}

User:
Change doctor name to Dr Ramesh

{
    "tool":"edit_field",
    "field":"hcp_name",
    "value":"Dr Ramesh"
}

User:
Search Dr Sharma

{
    "tool":"search_hcp",
    "name":"Dr Sharma"
}

User:
Save interaction

{
    "tool":"save_interaction"
}

User:
Summarize this meeting

{
    "tool":"summarize"
}
"""


def intent_node(state: AgentState):

    response = llm.invoke(
        SYSTEM_PROMPT + "\n\nUser:\n" + state["user_input"]
    )

    text = response.content.strip()

    text = text.replace("```json", "")
    text = text.replace("```", "").strip()

    match = re.search(r"\{.*\}", text, re.DOTALL)

    if not match:
        state["tool"] = ""
        state["fields"] = {}
        state["response"] = "Unable to understand request."
        return state

    data = json.loads(match.group())

    state["tool"] = data.get("tool", "")
    state["fields"] = data

    return state