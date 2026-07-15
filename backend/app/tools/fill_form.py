from app.agents.state import AgentState


def fill_form_tool(state: AgentState):
    print("========== FILL FORM TOOL ==========")

    fields = state.get("fields", {})

    # The LLM may return either:
    # {"action":"fill_form","form":{...}}
    # or {"fields":{...}}

    if "form" in fields:
        state["response"] = {
            "action": "fill_form",
            "form": fields["form"],
        }

    elif "fields" in fields:
        state["response"] = {
            "action": "fill_form",
            "form": fields["fields"],
        }

    else:
        state["response"] = {
            "action": "fill_form",
            "form": fields,
        }

    print(state["response"])

    return state