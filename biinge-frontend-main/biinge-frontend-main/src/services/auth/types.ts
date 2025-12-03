import { IApiResponse } from "@/lib/api/types";

export interface ISignInPayload {
  email: string;
}

export interface IPinInput {
  pin1: string;
  pin2: string;
  pin3: string;
  pin4: string;
  pin5: string;
  pin6: string;
}

export interface IAuthenticatePayload {
  email: string;
  passcode: string;
}

export interface IAuthToken {
  access: string;
  accessExpiresIn: string;
  refresh: string;
  refreshExpiresIn: string;
}

interface ISignIn {
  message: string;
  token: IAuthToken;
}

export interface IAuthenticateResponse extends IApiResponse {
  data: ISignIn;
}

export interface IYoutubeProfilePayload {
  username: string;
}

export interface IYoutubeProfile {
  channelName: string;
  channelDescription: string;
  profileImage: string;
  bannerImage: string;
  country: string;
  channelId: string;
}

export interface IYoutubeProfileResponse extends IApiResponse {
  data: IYoutubeProfile;
}

export interface CreateProfilePayload {
  username: string;
  channelName: string;
  channelDescription: string;
  channelId: string;
  thumbnail: string;
  bannerImage: string;
  country: string;
}
