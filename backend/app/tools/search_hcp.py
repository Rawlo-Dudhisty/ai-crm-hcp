from app.agents.state import AgentState
from app.tools.search_hcp_service import search_hcp


def search_hcp_tool(state: AgentState):

    print("========== SEARCH HCP TOOL ==========")

    name = state["fields"].get("name", "")

    print("Searching:", name)

    result = search_hcp.invoke({"name": name})

    print("RESULT FROM DATABASE:")
    print(result)

    state["response"] = {
        "action": "search_hcp",
        "result": result,
    }

    print("FINAL RESPONSE:")
    print(state["response"])

    return state