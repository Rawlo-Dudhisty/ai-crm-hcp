from app.agents.state import AgentState


def summarize_tool(state: AgentState):
    print("========== SUMMARIZE TOOL ==========")

    fields = state.get("fields", {})

    summary = ""

    if "summary" in fields:
        summary = fields["summary"]

    elif "discussion" in fields:
        summary = fields["discussion"][:200]

    else:
        summary = (
            "The interaction was completed successfully. "
            "The doctor discussed the product, showed interest, "
            "and a follow-up has been scheduled."
        )

    state["response"] = {
        "action": "generate_summary",
        "summary": summary,
    }

    print(state["response"])

    return state