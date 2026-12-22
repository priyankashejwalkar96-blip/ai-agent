import base64
import os
import re
from email.message import EmailMessage
from typing import Optional

import requests
from agents import function_tool
from bs4 import BeautifulSoup
from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build

SCOPES = [
    "https://www.googleapis.com/auth/spreadsheets",
    "https://www.googleapis.com/auth/gmail.compose",
]


def _get_google_credentials() -> Credentials:
    """Authenticate and return Google OAuth2 credentials."""
    creds_file = os.getenv("GOOGLE_CREDENTIALS_FILE", "credentials.json")
    token_file = "token.json"
    creds: Optional[Credentials] = None

    if os.path.exists(token_file):
        creds = Credentials.from_authorized_user_file(token_file, SCOPES)

    if not creds or not creds.valid:
        if creds and creds.expired and creds.refresh_token:
            creds.refresh(Request())
        else:
            if not os.path.exists(creds_file):
                raise FileNotFoundError(
                    f"Google credentials file '{creds_file}' not found. "
                    "Download OAuth2 credentials.json from Google Cloud Console."
                )
            flow = InstalledAppFlow.from_client_secrets_file(creds_file, SCOPES)
            creds = flow.run_local_server(port=0)
        with open(token_file, "w", encoding="utf-8") as token:
            token.write(creds.to_json())

    return creds


@function_tool
def search_solar_leads(query: str, max_results: int = 5) -> str:
    """Search the web for potential B2B solar panel leads (e.g. factories, schools, hospitals in Delhi)."""
    url = "https://html.duckduckgo.com/html/"
    headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}
    resp = requests.post(url, data={"q": query}, headers=headers, timeout=15)
    resp.raise_for_status()

    soup = BeautifulSoup(resp.text, "html.parser")
    results = []
    for item in soup.select(".result")[:max_results]:
        title_el = item.select_one(".result__a")
        snippet_el = item.select_one(".result__snippet")
        if not title_el:
            continue
        title = title_el.get_text(strip=True)
        link = title_el.get("href", "")
        snippet = snippet_el.get_text(strip=True) if snippet_el else ""
        results.append(f"- {title}\n  URL: {link}\n  Summary: {snippet}")

    return "\n".join(results) if results else "No results found."


@function_tool
def scrape_website_info(url: str) -> str:
    """Fetch a website's text and extract contact emails and key business details."""
    headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}
    try:
        resp = requests.get(url, headers=headers, timeout=15)
        resp.raise_for_status()
    except Exception as exc:
        return f"Failed to fetch {url}: {exc}"

    soup = BeautifulSoup(resp.text, "html.parser")
    title = soup.title.get_text(strip=True) if soup.title else "No title"
    text = soup.get_text(separator=" ", strip=True)
    emails = sorted(set(re.findall(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}", text)))

    return (
        f"Title: {title}\n"
        f"Emails found: {', '.join(emails) if emails else 'None found'}\n"
        f"Excerpt: {text[:1200]}"
    )


@function_tool
def save_lead_to_google_sheet(
    company_name: str,
    website: str,
    email: str,
    score: int,
    reason: str,
    status: str = "New",
) -> str:
    """Save a scored lead row into the configured Google Sheet."""
    sheet_id = os.getenv("GOOGLE_SHEET_ID")
    if not sheet_id:
        return "Error: GOOGLE_SHEET_ID is not set in .env."

    sheet_range = os.getenv("GOOGLE_SHEET_RANGE", "Leads!A:F")
    creds = _get_google_credentials()
    service = build("sheets", "v4", credentials=creds)

    values = [[company_name, website, email, score, reason, status]]
    body = {"values": values}
    result = (
        service.spreadsheets()
        .values()
        .append(
            spreadsheetId=sheet_id,
            range=sheet_range,
            valueInputOption="USER_ENTERED",
            body=body,
        )
        .execute()
    )
    updated = result.get("updates", {}).get("updatedRows", 1)
    return f"Saved '{company_name}' (score {score}/10) to Google Sheet ({updated} row added)."


@function_tool
def create_gmail_draft(to_email: str, subject: str, body: str) -> str:
    """Create a personalized outreach email draft in Gmail."""
    creds = _get_google_credentials()
    service = build("gmail", "v1", credentials=creds)

    message = EmailMessage()
    message.set_content(body)
    message["To"] = to_email
    message["Subject"] = subject

    encoded_message = base64.urlsafe_b64encode(message.as_bytes()).decode("utf-8")
    draft = (
        service.users()
        .drafts()
        .create(userId="me", body={"message": {"raw": encoded_message}})
        .execute()
    )
    return f"Created Gmail draft (ID: {draft.get('id')}) for {to_email}."
