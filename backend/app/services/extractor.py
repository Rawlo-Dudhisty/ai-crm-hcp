import json
import re

from app.services.groq_service import llm


def extract_interaction(user_input: str):

    prompt = f"""
You are an AI CRM Assistant.

Your job is to understand the user's request.

There are TWO possible actions.

------------------------
ACTION 1 : fill_form
------------------------

If the user describes a meeting, return:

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

------------------------
ACTION 2 : edit_field
------------------------

If the user wants to change one field, return:

Example:

User:
Change doctor name to Dr Ramesh

Return:

{{
   "action":"edit_field",
   "field":"hcp_name",
   "value":"Dr Ramesh"
}}

Another example:

User:
Change sentiment to Positive

Return:

{{
   "action":"edit_field",
   "field":"sentiment",
   "value":"Positive"
}}

Return ONLY valid JSON.

User:

{user_input}
"""

    response = llm.invoke(prompt)

    print("========== LLM RESPONSE ==========")
    print(response.content)
    print("==================================")

    text = response.content.strip()

    text = text.replace("```json", "").replace("```", "").strip()

    match = re.search(r"\{.*\}", text, re.DOTALL)

    if not match:
        raise Exception(f"LLM did not return JSON:\n{text}")

    return json.loads(match.group())