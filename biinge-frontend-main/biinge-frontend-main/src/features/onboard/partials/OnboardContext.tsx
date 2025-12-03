"use client";

import React, { ReactNode, createContext, useEffect, useState } from "react";
import OnboardLayout from "../ui/OnboardLayout";
import LoadingScreenWrap from "../steps/LoadingScreenWrap";
import { YouTubeVideoItem } from "@/services/profile/types";
import SelectVideosStep from "../steps/SelectVideosStep";
import NewsletterSampleStep from "../steps/NewsletterSampleStep";
import { useGenerateStyleGuide } from "@/services/profile";

export type OnboardData = {
  step?: number;
  videos: string[];
  topmostVideo: YouTubeVideoItem | undefined;
  sampleNewsletter: string | undefined;
  styleGuide: string | undefined;
};

import {
  GenerateStyleGuideResponse,
  GenerateStyleGuidePayload,
} from "@/services/profile/types";
import { UseMutateFunction } from "react-query";
import { ONBOARDING_KEY } from "@/constants";

interface IGenerateStyle {
  mutate: UseMutateFunction<
    GenerateStyleGuideResponse,
    string,
    GenerateStyleGuidePayload,
    unknown
  >;
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  error: any;
  data: GenerateStyleGuideResponse | undefined;
}

export type OnboardContextProps = {
  data: OnboardData;
  updateData: (data: Partial<OnboardData>) => void;
  currentStep: number;
  handleNextStep: () => void;
  handlePrevStep: (targetIndex?: number) => void;
  setShowHeader: (show: boolean) => void;
  clearData: () => void;
  setVideos: (data: YouTubeVideoItem[]) => void;
  videos: YouTubeVideoItem[];
  generateStyle: IGenerateStyle;
};

type Step = () => ReactNode;

const steps: Step[] = [
  () => <LoadingScreenWrap />,
  () => <SelectVideosStep />,
  () => <NewsletterSampleStep />,
];

export const OnboardContext = createContext<OnboardContextProps | undefined>(
  undefined
);

export const OnboardContextProvider = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [hideHeader, setHideHeader] = useState(false);
  const [data, setData] = useState<OnboardData>({
    videos: [],
    step: 0,
    topmostVideo: undefined,
    sampleNewsletter: undefined,
    styleGuide: undefined,
  });
  const [videos, setVideos] = useState<YouTubeVideoItem[] | undefined>(
    undefined
  );

  const {
    mutate,
    isLoading,
    isError,
    isSuccess,
    error,
    data: style,
  } = useGenerateStyleGuide();

  const handleNextStep = () => {
    setCurrentStep(Math.min(currentStep + 1, steps.length - 1));
  };

  const handleSetVideos = (data: YouTubeVideoItem[]) => setVideos(data);

  const handlePrevStep = (targetIndex?: number) => {
    if (targetIndex !== undefined) {
      return setCurrentStep(targetIndex);
    }

    let step = Math.max(currentStep - 1, 0);
    if (!step || step < 0) step = 0;
    setCurrentStep(step);
  };

  const updateData = (newData: Partial<OnboardData>) => {
    localStorage.setItem(
      ONBOARDING_KEY,
      JSON.stringify({
        ...data,
        ...newData,
        step: currentStep + (newData.step || 0),
      })
    );

    setData({ ...data, ...newData, step: currentStep + (newData.step || 0) });
  };

  const clearData = () => {
    localStorage.removeItem("onboardData");
    setData({
      step: 0,
      videos: [],
      topmostVideo: undefined,
      sampleNewsletter: undefined,
      styleGuide: undefined,
    });
  };

  const handleShowHeader = (show: boolean) => {
    setHideHeader(!show);
  };

  useEffect(() => {
    const storedData = localStorage.getItem(ONBOARDING_KEY);
    if (storedData) {
      const dataParsed: OnboardData = JSON.parse(storedData);
      setData(dataParsed);

      if (dataParsed.sampleNewsletter) {
        setCurrentStep(2);
      }
    }
  }, []);

  return (
    <OnboardContext.Provider
      value={{
        data,
        updateData,
        currentStep,
        handleNextStep,
        handlePrevStep,
        setShowHeader: handleShowHeader,
        clearData,
        setVideos: handleSetVideos,
        videos: videos!,
        generateStyle: {
          mutate,
          isLoading,
          isError,
          isSuccess,
          error,
          data: style,
        },
      }}
    >
      <OnboardLayout hideHeader={hideHeader}>
        {steps[currentStep]()}
      </OnboardLayout>
    </OnboardContext.Provider>
  );
};

export default OnboardContext;

export const useOnboardContext = () => {
  const context = React.useContext(OnboardContext);
  if (context === undefined) {
    throw new Error(
      "useRegisterContext must be used within a RegisterContextProvider"
    );
  }
  return context;
};
