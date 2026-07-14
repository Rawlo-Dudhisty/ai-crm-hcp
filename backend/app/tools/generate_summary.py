from langchain_core.tools import tool
from app.services.groq_service import llm
import json


@tool
def generate_summary(text: str):
    """
    Generate AI summary, sentiment, outcome and follow-up recommendation.
    """

    prompt = f"""
You are an AI CRM assistant for pharmaceutical field representatives.

Analyze the interaction below.

Return ONLY valid JSON.

Interaction:
{text}

Return format:

{{
    "summary":"",
    "sentiment":"",
    "outcome":"",
    "follow_up":""
}}
"""

    response = llm.invoke(prompt)

    try:
        return json.loads(response.content)

    except Exception:

        return {
            "summary": response.content,
            "sentiment": "Unknown",
            "outcome": "",
            "follow_up": ""
        }