from langgraph.graph import StateGraph, END

from app.agents.state import AgentState
from app.agents.agent import intent_node

from app.tools.fill_form import fill_form_tool
from app.tools.edit_field import edit_field_tool
from app.tools.save_interaction import save_interaction_tool
from app.tools.search_hcp import search_hcp_tool
from app.tools.summarize import summarize_tool


builder = StateGraph(AgentState)

builder.add_node("intent", intent_node)

builder.add_node("fill_form", fill_form_tool)
builder.add_node("edit_field", edit_field_tool)
builder.add_node("save", save_interaction_tool)
builder.add_node("search", search_hcp_tool)
builder.add_node("summary", summarize_tool)


builder.set_entry_point("intent")


def route(state):

    tool = state["tool"]

    if tool == "fill_form":
        return "fill_form"

    if tool == "edit_field":
        return "edit_field"

    if tool == "save_interaction":
        return "save"

    if tool == "search_hcp":
        return "search"

    return "summary"


builder.add_conditional_edges(
    "intent",
    route,
)

builder.add_edge("fill_form", END)
builder.add_edge("edit_field", END)
builder.add_edge("save", END)
builder.add_edge("search", END)
builder.add_edge("summary", END)


graph = builder.compile()