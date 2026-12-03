from langgraph.graph import StateGraph, END  # type: ignore[reportMissingImports]

from app.agents.state import AgentState
from app.agents.agent import intent_node

from app.tools.fill_form import fill_form_tool
from app.tools.edit_field import edit_field_tool
from app.tools.save_interaction import save_interaction_tool
from app.tools.search_hcp import search_hcp_tool
from app.tools.summarize import summarize_tool


builder = StateGraph(AgentState)

# Supervisor
builder.add_node("intent", intent_node)

# Worker Agents
builder.add_node("fill_form", fill_form_tool)
builder.add_node("edit_field", edit_field_tool)
builder.add_node("search_hcp", search_hcp_tool)
builder.add_node("save_interaction", save_interaction_tool)
builder.add_node("summarize", summarize_tool)

builder.set_entry_point("intent")


def router(state: AgentState):

    tool = state.get("tool", "")

    print(f"========== ROUTER ==========")
    print(f"Selected Tool: {tool}")

    routes = {
        "fill_form": "fill_form",
        "edit_field": "edit_field",
        "search_hcp": "search_hcp",
        "save_interaction": "save_interaction",
        "summarize": "summarize",
    }

    return routes.get(tool, END)
builder.add_conditional_edges(
    "intent",
    router,
)

builder.add_edge("fill_form", END)
builder.add_edge("edit_field", END)
builder.add_edge("search_hcp", END)
builder.add_edge("save_interaction", END)
builder.add_edge("summarize", END)

graph = builder.compile()