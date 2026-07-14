from langchain_core.tools import tool

@tool
def schedule_followup(days: int):
    return {
        "follow_up": f"{days} days"
    }