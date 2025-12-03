export const PUBSUB_SUBSCRIBE_URL = 'https://pubsubhubbub.appspot.com/subscribe';

export const YOUTUBE_FEED_URL = 'https://www.youtube.com/xml/feeds/videos.xml?channel_id=';
export const YOUTUBE_API_CALLBACK_URL = `${process.env.BACKEND_URL}/youtube-pubsub/callback`;
export const YOUTUBE_API_LEASE_SECONDS = 864000;