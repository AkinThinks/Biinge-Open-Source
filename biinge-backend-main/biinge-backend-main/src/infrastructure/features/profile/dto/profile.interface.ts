export interface UserProfileResponse {
  id: string;
  username: string;
  userId: string;
  channelName: string;
  channelId: string;
  bannerImage: string;
  thumbnail: string;
  bannerAnalysis?: string;
  thumbnailAnalysis?: string;
  country?: string;
  channelDescription: string;
}

export interface ChannelProfileResponse {
  channelName: string;
  channelDescription: string;
  channelId: string;
  profileImage: string;
  bannerImage: string;
  country: string;
  callToAction: string;
}

export interface CreateStyleGuide {
  userId: string;
  channelName: string;
  channelDescription: string;
  style: string;
}

export interface CreateProfile {
  username?: string;
  userId: string;
  channelName: string;
  channelDescription?: string;
  channelId: string;
  thumbnail?: string;
  bannerImage?: string;
  country?: string;
  bannerAnalysis?: string;
  thumbnailAnalysis?: string;
  brandName?: string;
}

export interface StyleGuide {
  id: string;
  userId: string;
  channelName: string;
  channelDescription: string;
  style: string;
}

export interface LandingPage {
  id: string;
  userId: string;
  pageHeader?: string;
  pageDescription?: string;
  fileName?: string;
  fileDescription?: string;
  fileUrl?: string;
  brandColor?: string;
  textColor?: string;
  useBranding: boolean;
  bannar?: string;
  logo?: string;
}

export interface CreateLandingPage {
  userId: string;
  pageHeader?: string;
  pageDescription?: string;
  fileName?: string;
  fileDescription?: string;
  fileUrl?: string;
  brandColor?: string;
  textColor?: string;
  useBranding: boolean;
  bannerImage?: string;
  profileImage?: string;
}

export interface UpdateProfile {
  channelName?: string;
  channelDescription?: string;
  thumbnail?: string;
  bannerImage?: string;
  country?: string;
  username?: string;
  bannerAnalysis?: string;
  thumbnailAnalysis?: string;
  brandName?: string;
}