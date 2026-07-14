from typing import TypedDict, Dict, Any

class AgentState(TypedDict):
    user_input: str
    intent: str
    tool: str
    fields: Dict[str, Any]
    response: str