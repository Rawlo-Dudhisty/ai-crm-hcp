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

----------------------------------------------------
For fill_form you MUST return ONLY these fields:

hcp_name
interaction_type
interaction_date
interaction_time
attendees
discussion
materials_shared
samples_distributed
summary
sentiment
outcome
follow_up

Do NOT use:

date
time
location
shared_items
doctor_interest
additional_requests

If any field is missing, return an empty string.

----------------------------------------------------

Always return ONLY valid JSON.

Examples

User:
On 2026-07-15 at 10:30 AM I met Dr Sharma at Apollo Hospital Hyderabad.
John and Priya attended the meeting.
We discussed diabetes management and insulin therapy.
I shared product brochures and sample medicines.
The doctor showed positive interest and requested additional clinical trial reports.
Follow up after two weeks.

Return

{
    "tool":"fill_form",
    "fields":{
        "hcp_name":"Dr Sharma",
        "interaction_type":"Meeting",
        "interaction_date":"2026-07-15",
        "interaction_time":"10:30",
        "attendees":"John, Priya",
        "discussion":"Discussed diabetes management and insulin therapy",
        "materials_shared":"Product brochures",
        "samples_distributed":"Sample medicines",
        "summary":"Doctor showed positive interest in the discussion.",
        "sentiment":"Positive",
        "outcome":"Requested additional clinical trial reports",
        "follow_up":"After two weeks"
    }
}

User:
Change follow up to after one week

Return

{
    "tool":"edit_field",
    "field":"follow_up",
    "value":"After one week"
}

User:
Search Dr Sharma

Return

{
    "tool":"search_hcp",
    "name":"Dr Sharma"
}

User:
Save interaction

Return

{
    "tool":"save_interaction"
}

User:
Summarize interaction

Return

{
    "tool":"summarize"
}
"""


def intent_node(state: AgentState):

    response = llm.invoke(
        SYSTEM_PROMPT + "\n\nUser:\n" + state["user_input"]
    )

    print("========== SUPERVISOR ==========")
    print(response.content)
    print("================================")

    text = response.content.strip()

    text = text.replace("```json", "")
    text = text.replace("```", "").strip()

    match = re.search(r"\{.*\}", text, re.DOTALL)

    if not match:
        state["tool"] = ""
        state["fields"] = {}
        state["response"] = {
            "message": "Unable to understand request."
        }
        return state

    data = json.loads(match.group())

    state["tool"] = data.get("tool", "")

    # Fill form
    if state["tool"] == "fill_form":
        state["fields"] = data.get("fields", {})

    # Edit field
    elif state["tool"] == "edit_field":
        state["fields"] = {
            "field": data.get("field", ""),
            "value": data.get("value", ""),
        }

    # Search
    elif state["tool"] == "search_hcp":
        state["fields"] = {
            "name": data.get("name", ""),
        }

    else:
        state["fields"] = {}

    return state