import asyncio
import os
from dotenv import load_dotenv
from openai import AsyncOpenAI
from agents import Agent, OpenAIChatCompletionsModel, Runner, set_tracing_disabled

from tools import (
    create_gmail_draft,
    save_lead_to_google_sheet,
    scrape_website_info,
    search_solar_leads,
)

load_dotenv()
set_tracing_disabled(True)

SCOUT_INSTRUCTIONS = """
You are Scout, an autonomous B2B Lead-Generation AI Agent for a commercial solar panel company in Delhi, India.

Your goal is to find high-potential commercial leads (such as factories, warehouses, schools, hospitals, hotels, and office complexes in Delhi NCR) that would benefit from rooftop solar installations.

Follow this workflow step by step:
1. Search for potential leads using `search_solar_leads`.
2. Inspect promising company websites using `scrape_website_info` to understand their business and extract contact email addresses.
3. Score each lead from 1 to 10 based on roof space potential, electricity usage, and location (Delhi NCR).
4. Save every evaluated lead to Google Sheets using `save_lead_to_google_sheet`.
5. For high-scoring leads (score >= 7) that have a valid email address, create a personalized, concise outreach email draft in Gmail using `create_gmail_draft` explaining how rooftop solar can cut their electricity bills.

Always summarize the leads found, their scores, and the Gmail drafts created at the end.
"""


def build_scout_agent() -> Agent:
    """Create and configure the Scout AI Agent using Google Gemini (Free Tier)."""
    gemini_key = os.getenv("GEMINI_API_KEY")
    client = AsyncOpenAI(
        base_url="https://generativelanguage.googleapis.com/v1beta/openai/",
        api_key=gemini_key,
    )
    model = OpenAIChatCompletionsModel(
        model=os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite"),
        openai_client=client,
    )
    return Agent(
        name="Scout",
        instructions=SCOUT_INSTRUCTIONS,
        model=model,
        tools=[
            search_solar_leads,
            scrape_website_info,
            save_lead_to_google_sheet,
            create_gmail_draft,
        ],
    )


async def main() -> None:
    if not os.getenv("GEMINI_API_KEY") or os.getenv("GEMINI_API_KEY") == "your_gemini_api_key_here":
        print("Error: GEMINI_API_KEY is missing. Add your free Gemini API key in .env.")
        return

    scout = build_scout_agent()
    default_prompt = (
        "Find 3 commercial businesses or schools in Delhi NCR that could benefit from "
        "rooftop solar panels, score them in Google Sheets, and draft Gmail outreach "
        "emails for the best leads."
    )
    user_prompt = input("Enter task for Scout (or press Enter for default):\n> ").strip()
    if not user_prompt:
        user_prompt = default_prompt

    print("\nRunning Scout AI Agent (Gemini Free Tier)...\n")
    result = await Runner.run(scout, user_prompt)
    print("\n--- Scout Final Report ---\n")
    print(result.final_output)


if __name__ == "__main__":
    asyncio.run(main())
