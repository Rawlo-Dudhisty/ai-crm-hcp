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

If the user describes an interaction or meeting, extract ALL available fields.

Rules:

- interaction_date must be in YYYY-MM-DD format.
- interaction_time must be in HH:MM (24-hour) format.
- If a field is not mentioned, return an empty string.
- Do not invent information.

Return:

{
    "action":"fill_form",
    "form":{
        "hcp_name":"",
        "interaction_type":"",
        "interaction_date":"",
        "interaction_time":"",
        "attendees":"",
        "discussion":"",
        "materials_shared":"",
        "samples_distributed":"",
        "summary":"",
        "sentiment":"",
        "outcome":"",
        "follow_up":""
    }
}

Example

User:
On 2026-07-15 at 10:30 AM I met Dr Sharma at Apollo Hospital. We discussed diabetes medicine. John attended the meeting. I shared product brochures and sample medicines. The doctor showed positive interest and requested additional clinical reports. Follow up after two weeks.

Return

{
    "action":"fill_form",
    "form":{
        "hcp_name":"Dr Sharma",
        "interaction_type":"Meeting",
        "interaction_date":"2026-07-15",
        "interaction_time":"10:30",
        "attendees":"John",
        "discussion":"Discussed diabetes medicine",
        "materials_shared":"Product brochures",
        "samples_distributed":"Sample medicines",
        "summary":"Doctor showed positive interest in diabetes medicine and requested additional clinical reports.",
        "sentiment":"Positive",
        "outcome":"Requested additional clinical reports",
        "follow_up":"After two weeks"
    }
}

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