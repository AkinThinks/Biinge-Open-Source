import { Api } from "@/lib/api";
import { useCustomQuery } from "@/lib/react-query/query";
import {
  GenerateStyleGuidePayload,
  GenerateStyleGuideResponse,
  GetStyleGuideResponse,
  GetYoutubeVideosPayload,
  GetYoutubeVideosResponse,
  UpdateStyleGuidePayload,
  UpdateStyleGuideResponse,
} from "./types";
import { BASE_PROFILE_PATH } from "@/constants";
import { QueryObserverOptions } from "react-query";
import { useCustomMutation } from "@/lib/react-query/mutation";

const getYoutubeVideos = async (data: GetYoutubeVideosPayload) => {
  try {
    const res: GetYoutubeVideosResponse = await Api.get(
      `${BASE_PROFILE_PATH}/videos?max=${data.max}&duration=${data.duration}`
    );
    return res;
  } catch (error) {
    throw error;
  }
};

const getStyleGuide = async () => {
  try {
    const res: GetStyleGuideResponse = await Api.get(
      `${BASE_PROFILE_PATH}/style`
    );
    return res;
  } catch (error) {
    throw error;
  }
};

const generateStyle = async (data: GenerateStyleGuidePayload) => {
  const videoIds = data.videoIds.toString();

  try {
    const res: GenerateStyleGuideResponse = await Api.post(
      `${BASE_PROFILE_PATH}/train`,
      { videoIds }
    );
    return res;
  } catch (error) {
    throw error;
  }
};

const updateStyleGuide = async (data: UpdateStyleGuidePayload) => {
  try {
    const res: UpdateStyleGuideResponse = await Api.patch(
      `${BASE_PROFILE_PATH}/style`,
      data
    );
    return res;
  } catch (error) {
    throw error;
  }
};

export const useGetYoutubeVideos = ({
  duration,
  max,
}: GetYoutubeVideosPayload) =>
  useCustomQuery<GetYoutubeVideosResponse, string, GetYoutubeVideosResponse>({
    queryKey: ["youtube-videos", max, duration],
    queryFn: () => getYoutubeVideos({ duration, max }),
  });

export const useGetStyleGuide = (
  options: QueryObserverOptions<
    GetStyleGuideResponse,
    string,
    GetStyleGuideResponse
  > = {}
) =>
  useCustomQuery<GetStyleGuideResponse, string, GetStyleGuideResponse>({
    queryKey: ["style-guide"],
    queryFn: () => getStyleGuide(),
    ...options,
  });

export const useGenerateStyleGuide = () =>
  useCustomMutation<
    GenerateStyleGuideResponse,
    string,
    GenerateStyleGuidePayload
  >({
    mutationFn: generateStyle,
  });

export const useUpdateStyleGuide = () =>
  useCustomMutation<UpdateStyleGuideResponse, string, UpdateStyleGuidePayload>({
    mutationFn: updateStyleGuide,
  });
