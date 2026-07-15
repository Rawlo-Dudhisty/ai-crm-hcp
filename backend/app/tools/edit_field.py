from app.agents.state import AgentState


def edit_field_tool(state: AgentState):
    print("========== EDIT FIELD TOOL ==========")

    fields = state.get("fields", {})

    state["response"] = {
        "action": "edit_field",
        "field": fields.get("field", ""),
        "value": fields.get("value", ""),
    }

    print(state["response"])

    return state