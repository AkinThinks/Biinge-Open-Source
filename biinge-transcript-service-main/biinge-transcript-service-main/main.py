from flask import Flask, request, jsonify
from functools import wraps
from youtube_transcript_api import YouTubeTranscriptApi
from youtube_transcript_api.formatters import JSONFormatter, TextFormatter
import requests
from dotenv import load_dotenv
import os
import praw

formatter = TextFormatter()

reddit = praw.Reddit(
        client_id=os.getenv("CLIENT_ID"),
        client_secret=os.getenv("CLIENT_SECRET"),
        user_agent=os.getenv("USER_AGENT"),
    )


app = Flask(__name__)

load_dotenv()

API_KEY = os.getenv("API_KEY")

def require_api_key(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        api_key = request.headers.get('x-api-key')
        if not api_key or api_key != API_KEY:
            return jsonify({"message": "Forbidden: Unauthorized access"}), 401
        return f(*args, **kwargs)
    return decorated_function



@app.route('/health', methods=['GET'])
@require_api_key
def api():
    return jsonify({"message": "Hello, World!"})


@app.route('/transcript', methods=['POST'])
@require_api_key
def get_transcript():
    video_id = request.json.get('videoId', "")

    if not video_id:
        return jsonify({"message": "No videoId provided"}), 400

    print(f"video_id: {video_id}")

    try:
        transcript = YouTubeTranscriptApi.get_transcript(video_id=video_id)
        return formatter.format_transcript(transcript=transcript)
    except Exception as e:
        print(f"Error retrieving transcript for video {video_id}: {str(e)}")
        return jsonify({"message": "Error retrieving transcript"}), 500


@app.route('/transcripts', methods=['POST'])
@require_api_key
def get_transcripts():
    video_ids = request.json.get('videoIds', [])
    languages = request.json.get('languages', ["en"])

    print(f"languages: {languages}")


    try:
        transcripts = YouTubeTranscriptApi.get_transcripts(video_ids=video_ids)
        return transcripts
    except Exception as e:
        print(f"Error retrieving transcript for video {video_ids} in language {languages}: {str(e)}")
        return jsonify({"message": "Error retrieving transcript"}), 500


@app.route('/search', methods=['POST'])
@require_api_key
def get_videos():
    channelId = request.json.get('channelId', "")
    duration = request.json.get('duration', "")

    try:

        url = "https://www.googleapis.com/youtube/v3/search"
        params = {
            'part': 'snippet',
            'type': 'video',
            'channelId': channelId,
            'maxResults': 5,
            'order': 'date',
            'videoDuration': duration,
            'key': os.getenv("YOUTUBE_DATA_API_KEY"),  
        }

        response = requests.get(url, params=params)
        videos = response.json()
        return jsonify(videos)
    except Exception as e:
        print(f"Error retrieving videos for channel {channelId} with duration {duration}: {str(e)}")
        return jsonify({"message": "Error retrieving videos"}), 500


@app.route('/search-reddit', methods=['POST'])
@require_api_key
def get_reddit_posts():
    keyword = request.json.get('keyword', "")
    limit = request.json.get('limit', 5)

    try:
        matching_subreddits = []
        subreddits = reddit.subreddits.search_by_name(keyword, include_nsfw=True, exact=False)
        for subreddit in subreddits:
            if keyword.lower() in subreddit.display_name.lower():
                matching_subreddits.append(subreddit.display_name)
        
            if len(matching_subreddits) >= limit:
                break
    
        return jsonify(matching_subreddits)
        
    except Exception as e:
        print(f"Error retrieving posts for keyword {keyword}: {str(e)}")
        return jsonify({"message": "Error retrieving posts"}), 500
    

if __name__ == '__main__':
    app.run()