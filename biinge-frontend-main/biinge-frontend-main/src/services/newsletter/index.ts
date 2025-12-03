import { Api } from "@/lib/api";
import { BASE_NEWSLETTER_PATH } from "@/constants";
import { useCustomMutation } from "@/lib/react-query/mutation";
import { INewsletterPayload, INewsletterResponse } from "./types";

const generateNewletter = async (data: INewsletterPayload) => {
  try {
    const res: INewsletterResponse = await Api.post(
      `${BASE_NEWSLETTER_PATH}/`,
      data
    );
    return res;
  } catch (error) {
    throw error;
  }
};

export const useGenerateNewsletter = () =>
  useCustomMutation<INewsletterResponse, string, INewsletterPayload>({
    mutationFn: generateNewletter,
  });
