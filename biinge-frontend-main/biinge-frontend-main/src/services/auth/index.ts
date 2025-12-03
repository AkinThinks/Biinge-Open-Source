import { Cookies } from "react-cookie";
import { Api } from "@/lib/api";
import { BASE_AUTH_PATH, BASE_PROFILE_PATH, USER_TOKEN_KEY } from "@/constants";
import { useCustomMutation } from "@/lib/react-query/mutation";
import {
  IAuthenticatePayload,
  IAuthToken,
  ISignInPayload,
  IAuthenticateResponse,
  IYoutubeProfilePayload,
  IYoutubeProfileResponse,
  CreateProfilePayload,
} from "./types";
import { QueryObserverOptions } from "react-query";
import { useCustomQuery } from "@/lib/react-query/query";

const cookies = new Cookies();

export const loadAuthToken = (): IAuthToken | null => {
  const sToken = cookies.get(USER_TOKEN_KEY);

  if (sToken) {
    return sToken;
  }
  return null;
};

export const saveAuthToken = (token: IAuthToken): void => {
  const sToken = cookies.get(USER_TOKEN_KEY);

  cookies.set(USER_TOKEN_KEY, JSON.stringify({ ...sToken, ...token }), {
    path: "/",
  });
};

export const deleteAuthToken = (): void => cookies.remove(USER_TOKEN_KEY);

const signinUser = async (data: ISignInPayload) => {
  try {
    const res: IAuthenticateResponse = await Api.post(
      `${BASE_AUTH_PATH}/register`,
      {
        email: data.email,
      }
    );
    return res;
  } catch (error) {
    throw error;
  }
};

const authenticateUser = async (data: IAuthenticatePayload) => {
  try {
    const res: IAuthenticateResponse = await Api.post(
      `${BASE_AUTH_PATH}/authenticate`,
      data
    );
    if (res.data.token) {
      saveAuthToken(res.data.token);
    }

    return res;
  } catch (error) {
    throw error;
  }
};

const getYoutubeProfile = async ({ username }: IYoutubeProfilePayload) => {
  try {
    const res: IYoutubeProfileResponse = await Api.get(
      `${BASE_PROFILE_PATH}/channel/${username}`
    );

    return res;
  } catch (error) {
    throw error;
  }
};

const createProfile = async (data: CreateProfilePayload) => {
  try {
    const res: any = await Api.post(`${BASE_PROFILE_PATH}`, data);
    return res;
  } catch (error) {
    throw error;
  }
};

export const useSignInUser = (onSuccess: () => void, onError: () => void) =>
  useCustomMutation<IAuthenticateResponse, Error, ISignInPayload>({
    mutationFn: signinUser,
    onSuccess,
    onError,
  });

export const useAuthenticateUser = (
  onSuccess: () => void,
  onError: () => void
) =>
  useCustomMutation<IAuthenticateResponse, Error, IAuthenticatePayload>({
    mutationFn: authenticateUser,
    onSuccess,
    onError,
  });

export const useGetYoutubeProfile = (
  data: IYoutubeProfilePayload,
  options: QueryObserverOptions<
    IYoutubeProfileResponse,
    string,
    IYoutubeProfileResponse
  > = {}
) =>
  useCustomQuery<IYoutubeProfileResponse, string, IYoutubeProfileResponse>({
    queryKey: ["youtube-profile", data.username],
    queryFn: () => getYoutubeProfile(data),
    ...options,
  });

export const useCreateProfile = (onSuccess: () => void) =>
  useCustomMutation<any, Error, CreateProfilePayload>({
    mutationFn: createProfile,
    onSuccess,
  });
