import { IApiResponse } from "@/lib/api/types";

export interface INewsletterPayload {
  videoId: string;
}

interface Newsletter {
  id: string;
  title: string;
  content: string;
  isSent: boolean;
  videoId: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface INewsletterResponse extends IApiResponse {
  data: Newsletter;
}
