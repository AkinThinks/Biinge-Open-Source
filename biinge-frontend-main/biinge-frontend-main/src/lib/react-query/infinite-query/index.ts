import type { UseInfiniteQueryOptions } from "react-query";
import { useInfiniteQuery } from "react-query";

export const useBiingeInfiniteQuery = <ResponseType, ErrorType, PayloadType>(
  options: UseInfiniteQueryOptions<ResponseType, ErrorType, PayloadType>
) => {
  const defaultSettings: UseInfiniteQueryOptions<
    ResponseType,
    ErrorType,
    PayloadType
  > = {
    retry: 0,
    retryDelay: 0,
    staleTime: 5 * 60 * 1000, // 5 min
    refetchOnWindowFocus: false,
    enabled: true,
  };

  const combinedOptions = { ...defaultSettings, ...options };
  return useInfiniteQuery<ResponseType, ErrorType, PayloadType>({
    ...combinedOptions,
  });
};
