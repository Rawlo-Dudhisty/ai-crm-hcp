from app.agents.state import AgentState

def summarize_tool(state: AgentState):

    print("Generating Summary")

    state["response"] = "Summary Generated"

    return state