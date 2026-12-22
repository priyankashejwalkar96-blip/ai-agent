# Scout — Solar Lead-Generation AI Agent

Built with the **OpenAI Agents SDK** (`openai-agents`), **Google Sheets API**, and **Gmail API** (inspired by the YouTube tutorial *"AI Agents Full Course: Build, Deploy & Sell in 1 Hour!"*).

## Features
- **Web Search (`search_solar_leads`)**: Finds commercial businesses, schools, and factories in Delhi NCR.
- **Website Scraper (`scrape_website_info`)**: Extracts business details and contact email addresses.
- **Google Sheets (`save_lead_to_google_sheet`)**: Logs and scores leads (1–10) in your Google Sheet.
- **Gmail Drafts (`create_gmail_draft`)**: Automatically drafts personalized outreach emails for top leads (score >= 7).

## Setup Instructions

1. **Install Python dependencies**:
   ```powershell
   cd scout-agent
   pip install -r requirements.txt
   ```

2. **Configure environment variables**:
   - Copy `.env.example` to `.env`:
     ```powershell
     Copy-Item .env.example .env
     ```
   - Add your `OPENAI_API_KEY` and `GOOGLE_SHEET_ID` in `.env`.
   - In your Google Sheet, create a tab named `Leads` with headers:
     `Company Name | Website | Email | Score | Reason | Status`

3. **Add Google OAuth2 Credentials**:
   - In [Google Cloud Console](https://console.cloud.google.com/), enable **Google Sheets API** and **Gmail API**.
   - Create an **OAuth 2.0 Client ID** (Desktop App) and download the JSON file as `credentials.json` inside `scout-agent/`.

4. **Run Scout**:
   ```powershell
   python agent.py
   ```
   On the first run, a browser window will open to sign in with your Google account and grant Sheets + Gmail permissions.
