import json
import re

from app.services.groq_service import llm


def extract_interaction(user_input: str):

    prompt = f"""
You are an AI CRM Assistant.

Understand the user's request.

There are FIVE possible actions.

=========================================
ACTION 1 : fill_form
=========================================

If the user describes an interaction or meeting, return:

{{
    "action":"fill_form",
    "form":{{
        "hcp_name":"",
        "interaction_type":"",
        "discussion":"",
        "summary":"",
        "sentiment":"",
        "outcome":"",
        "follow_up":""
    }}
}}

Example

User:
I met Dr Sharma yesterday and discussed diabetes medicine.

Return

{{
    "action":"fill_form",
    "form":{{
        "hcp_name":"Dr Sharma",
        "interaction_type":"Meeting",
        "discussion":"Discussed diabetes medicine",
        "summary":"Doctor showed interest",
        "sentiment":"Positive",
        "outcome":"Requested brochure",
        "follow_up":"After two weeks"
    }}
}}

=========================================
ACTION 2 : edit_field
=========================================

If the user wants to change one field

Example

User:
Change follow up to after one week

Return

{{
    "action":"edit_field",
    "field":"follow_up",
    "value":"After one week"
}}

=========================================
ACTION 3 : search_hcp
=========================================

If the user searches for a doctor

Example

User:
Search Dr Sharma

Return

{{
    "action":"search_hcp",
    "name":"Dr Sharma"
}}

=========================================
ACTION 4 : summarize
=========================================

If the user asks to summarize

Example

User:
Summarize interaction

Return

{{
    "action":"summarize"
}}

=========================================
ACTION 5 : save_interaction
=========================================

If the user wants to save

Example

User:
Save interaction

Return

{{
    "action":"save_interaction"
}}

IMPORTANT

Return ONLY valid JSON.

Never explain.

Never answer in English.

Only return JSON.

User:

{user_input}
"""

    response = llm.invoke(prompt)

    print("========== LLM RESPONSE ==========")
    print(response.content)
    print("==================================")

    text = response.content.strip()

    text = text.replace("```json", "")
    text = text.replace("```", "").strip()

    match = re.search(r"\{.*\}", text, re.DOTALL)

    if not match:
        raise Exception(f"LLM did not return JSON:\\n{text}")

    return json.loads(match.group())