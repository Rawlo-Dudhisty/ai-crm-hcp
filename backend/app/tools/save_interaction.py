import json
from urllib.error import URLError
from urllib.request import Request, urlopen

from app.agents.state import AgentState


API_URL = "http://localhost:8000/interactions/"


def save_interaction_tool(state: AgentState):
    print("========== SAVE INTERACTION TOOL ==========")

    fields = state.get("fields", {})

    payload = {
        "hcp_name": fields.get("hcp_name", ""),
        "interaction_type": fields.get("interaction_type", ""),
        "interaction_date": fields.get("interaction_date") or None,
        "interaction_time": fields.get("interaction_time") or None,
        "discussion": fields.get("discussion", ""),
        "summary": fields.get("summary", ""),
        "sentiment": fields.get("sentiment", ""),
        "outcome": fields.get("outcome", ""),
        "follow_up": fields.get("follow_up", ""),
    }

    print("Payload:", payload)

    try:
        request = Request(
            API_URL,
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urlopen(request, timeout=10) as response:
            data = json.loads(response.read().decode("utf-8"))

        state["response"] = {
            "action": "save_interaction",
            "message": data.get(
                "message",
                "Interaction Saved Successfully"
            ),
            "data": data.get("data"),
        }

        print("Database save successful")
        print(state["response"])

    except (URLError, TimeoutError, json.JSONDecodeError) as e:
        print("Database save failed:", str(e))

        state["response"] = {
            "action": "save_interaction",
            "message": "Failed to save interaction.",
            "error": str(e),
        }

    return state