import json

from app.services.groq_service import llm
from app.agents.state import AgentState


SYSTEM_PROMPT = """
You are an AI CRM assistant.

Your job is to understand the user's request.

Return ONLY valid JSON.

Available tools:

1. fill_form
2. edit_field
3. save_interaction
4. search_hcp
5. summarize

Examples:

User:
I met Dr Sharma today.

Return:

{
  "tool":"fill_form",
  "fields":{
      "hcp_name":"Dr Sharma",
      "interaction_type":"Meeting"
  }
}

User:
Change doctor name to Dr Ramesh

Return:

{
 "tool":"edit_field",
 "field":"hcp_name",
 "value":"Dr Ramesh"
}

User:
Save it

Return:

{
 "tool":"save_interaction"
}
"""


def intent_node(state: AgentState):

    response = llm.invoke(
        SYSTEM_PROMPT + "\n\nUser:\n" + state["user_input"]
    )

    data = json.loads(response.content)

    state["tool"] = data.get("tool", "")

    state["fields"] = data

    return state