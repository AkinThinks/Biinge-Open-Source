# Biinge Transcript Service

Microservice for fetching YouTube transcripts, searching videos, and querying Reddit content.

Built with **Python**, **Flask**, `youtube_transcript_api`, **YouTube Data API**, and **PRAW** (Reddit API).

## Setup

### Prerequisites

- Python 3.10+
- pip

### Installation

1. **Create a virtual environment:**

```bash
python -m venv venv
```

2. **Activate the virtual environment:**

**Windows:**
```bash
venv\Scripts\activate
```

**macOS/Linux:**
```bash
source venv/bin/activate
```

3. **Install dependencies:**

```bash
pip install -r requirements.txt
```

4. **Set up environment variables:**

Copy the example env file and fill in your values:

```bash
cp ../transcript.env.example .env
```

Required variables:
- `API_KEY`: API key for securing endpoints (must match what the backend uses)
- `YOUTUBE_DATA_API_KEY`: YouTube Data API v3 key (get from [Google Cloud Console](https://console.cloud.google.com/))
- `CLIENT_ID`, `CLIENT_SECRET`, `USER_AGENT`: Reddit API credentials (optional, only needed for `/search-reddit`)

5. **Run the service:**

```bash
python main.py
```

The service will start on `http://localhost:5000` (or your configured port).

## API Endpoints

All endpoints require the `x-api-key` header matching your `API_KEY` environment variable.

- `GET /health`: Health check
- `POST /transcript`: Get transcript for a single video
  ```json
  { "videoId": "dQw4w9WgXcQ" }
  ```
- `POST /transcripts`: Get transcripts for multiple videos
  ```json
  { "videoIds": ["id1", "id2"], "languages": ["en"] }
  ```
- `POST /search`: Search YouTube videos by channel
  ```json
  { "channelId": "UC...", "duration": "any|short|medium|long" }
  ```
- `POST /search-reddit`: Search Reddit subreddits by keyword
  ```json
  { "keyword": "python", "limit": 5 }
  ```

## Deployment

The service can be deployed to:
- **Heroku** (see `Procfile`)
- **Google Cloud Run**
- **AWS Lambda** (with modifications)
- Any Python hosting platform

Make sure to set environment variables in your hosting platform.

