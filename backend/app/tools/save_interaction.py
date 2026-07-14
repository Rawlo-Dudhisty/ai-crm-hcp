from app.agents.state import AgentState

def save_interaction_tool(state: AgentState):

    print("Saving interaction...")

    state["response"] = "Interaction Saved"

    return state