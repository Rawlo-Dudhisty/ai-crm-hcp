from app.agents.state import AgentState

def fill_form_tool(state: AgentState):
    print("===== FILL FORM TOOL =====")

    if "fields" in state["fields"]:
        state["response"] = state["fields"]["fields"]
    else:
        state["response"] = state["fields"]

    return state