export interface BannerPromptDTO {
  bannarUrl: string;
}

export interface ChannelSummaryPromptDTO {
  channelName: string;
  channelDescription: string;
  channelBannerAnalysis: string;
}

export interface ThumbnailPromptDTO {
  thumbnail: string;
}

export interface CommentAnalysisPrompt {
  comments: string;
  thumbnailAnalysis: string;
}

export interface StyleGuideDTO {
  channelName: string;
  channelDescription: string;
  channelBannerAnalysis: string;
  channelThumbnailAnalysis: string;
  videoContexts: string;
}

export interface SampleNewsletterPromptDTO {
  styleGuide: string;
  channelName: string;
  channelDescription: string;
  channelBannerAnalysis: string;
  channelThumbnailAnalysis: string;
  videoContexts: string;
}

export interface ICallToAction {
  channelName?: string
  channelDescription?: string
  keywords?: string
}
