import { IApiResponse } from "@/lib/api/types";

export interface GetYoutubeVideosResponse extends IApiResponse {
  data: YoutubeVideo;
}

interface YoutubeVideo {
  kind: string;
  etag: string;
  items: YouTubeVideoItem[];
}

export interface YouTubeVideoItem {
  kind: string;
  etag: string;
  id: string;
  snippet: Snippet;
  statistics: {
    viewCount: string;
    likeCount: string;
    favoriteCount: string;
    commentCount: string;
  };
}

interface Snippet {
  publishedAt: string;
  channelId: string;
  title: string;
  description: string;
  thumbnails: Thumbnails;
  channelTitle: string;
  tags: string[];
  categoryId: string;
  liveBroadcastContent: string;
  localized: Localized;
  defaultAudioLanguage: string;
}

interface Thumbnails {
  default: Thumbnail;
  medium: Thumbnail;
  high: Thumbnail;
}

interface Thumbnail {
  url: string;
  width: number;
  height: number;
}
interface Localized {
  title: string;
  description: string;
}

export interface GetYoutubeVideosPayload {
  max?: number; // number of videos to get
  duration?: string; // "short", "medium", "long"
}

interface StyleGuide {
  id: string;
  userId: string;
  channelName: string;
  channelDescription: string;
  style: string;
}
export interface GetStyleGuideResponse extends IApiResponse {
  data: StyleGuide;
}

export interface GenerateStyleGuidePayload {
  videoIds: string[];
}

interface StyleGuide {
  id: string;
  userId: string;
  channelName: string;
  channelDescription: string;
  style: string;
}

export interface GenerateStyleGuideResponse extends IApiResponse {
  data: StyleGuide;
}

export interface UpdateStyleGuidePayload {
  channelName?: string;
  channelDescription?: string;
  style: string;
}

export interface UpdateStyleGuideResponse extends IApiResponse {
  data: StyleGuide;
}
