from app.agents.state import AgentState


def save_interaction_tool(state: AgentState):
    print("========== SAVE INTERACTION TOOL ==========")

    state["response"] = {
        "action": "save_interaction",
        "message": "Interaction Saved Successfully"
    }

    print(state["response"])

    return state