from app.agents.state import AgentState

def edit_field_tool(state: AgentState):
    print("===== EDIT FIELD TOOL =====")

    state["response"] = state["fields"]

    return state