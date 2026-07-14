from langgraph.prebuilt import create_react_agent

from app.core.llm import llm

from app.prompts.system_prompt import SYSTEM_PROMPT

from app.tools.log_interaction import log_interaction
from app.tools.edit_interaction import edit_interaction
from app.tools.search_hcp import search_hcp
from app.tools.generate_summary import generate_summary
from app.tools.schedule_followup import schedule_followup

tools = [
    log_interaction,
    edit_interaction,
    search_hcp,
    generate_summary,
    schedule_followup,
]

agent = create_react_agent(
    llm,
    tools,
    prompt=SYSTEM_PROMPT,
)