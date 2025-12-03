"use client";
import React, { createContext, ReactNode, useEffect, useState } from "react";
import AuthLayout from "../ui/AuthLayout";
import EmailStep from "../steps/EmailStep";
import PasscodeStep from "../steps/PasscodeStep";
import YoutubeChannelStep from "../steps/YoutubeChannelStep";
import LoadingScreen from "../../../../components/ui/LoadingScreen";
import { ONBOARDING_KEY, REGISTER_KEY } from "@/constants";

export type RegistrationData = {
  email: string;
  step?: number;
  type: "signin" | "signup";
  channelName: string;
  channelDescription: string;
  channelId: string;
  profileImage: string;
  bannerImage: string;
  country: string;
  username: string;
};

export type RegisterContextProps = {
  data: RegistrationData;
  updateData: (data: Partial<RegistrationData>) => void;
  currentStep: number;
  handleNextStep: () => void;
  handlePrevStep: (targetIndex?: number) => void;
  setShowHeader: (show: boolean) => void;
  clearData: () => void;
  handleSetIndex: (index: number) => void;
};

type Step = () => ReactNode;

const steps: Step[] = [
  () => <EmailStep />,
  () => <PasscodeStep />,
  () => <YoutubeChannelStep />,
];

export const RegisterContext = createContext<RegisterContextProps | undefined>(
  undefined
);

interface RegisterContextProviderProps {
  type?: "signin" | "signup";
  children?: ReactNode;
}

export const RegisterContextProvider = ({
  type = "signup",
  children,
}: RegisterContextProviderProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [hideHeader, setHideHeader] = useState(false);
  const [data, setData] = useState<RegistrationData>({
    email: "",
    step: 0,
    channelName: "",
    channelDescription: "",
    channelId: "",
    profileImage: "",
    bannerImage: "",
    country: "",
    username: "",
    type,
  });

  const handleNextStep = () => {
    setCurrentStep(Math.min(currentStep + 1, steps.length - 1));
  };

  const handleSetIndex = (index: number) => {
    updateData({ step: index });
    setCurrentStep(index);
  };

  const handlePrevStep = (targetIndex?: number) => {
    if (targetIndex !== undefined) {
      return setCurrentStep(targetIndex);
    }

    let step = Math.max(currentStep - 1, 0);
    if (!step || step < 0) step = 0;
    setCurrentStep(step);
  };

  const updateData = (newData: Partial<RegistrationData>) => {
    localStorage.setItem(
      REGISTER_KEY,
      JSON.stringify({
        ...data,
        ...newData,
        step: currentStep + (newData.step || 0),
      })
    );

    setData({ ...data, ...newData, step: currentStep + (newData.step || 0) });
  };

  const clearData = () => {
    localStorage.removeItem(REGISTER_KEY);
    localStorage.removeItem(ONBOARDING_KEY);
    setData({
      email: "",
      step: 0,
      channelName: "",
      channelDescription: "",
      channelId: "",
      profileImage: "",
      bannerImage: "",
      country: "",
      username: "",
      type: "signup",
    });
    setCurrentStep(0);
  };

  const handleShowHeader = (show: boolean) => {
    setHideHeader(!show);
  };

  useEffect(() => {
    const storedData = localStorage.getItem(REGISTER_KEY);
    if (storedData) {
      const dataParsed: RegistrationData = JSON.parse(storedData);
      setData(dataParsed);

      if (dataParsed.step && dataParsed.step <= 2) {
        setCurrentStep(dataParsed.step);
      } else if (dataParsed.step && dataParsed.step > 2) {
        setCurrentStep(2);
      }
    }
  }, []);

  return (
    <RegisterContext.Provider
      value={{
        data,
        updateData,
        currentStep,
        handleNextStep,
        handlePrevStep,
        setShowHeader: handleShowHeader,
        clearData,
        handleSetIndex,
      }}
    >
      {children ? (
        children
      ) : (
        <AuthLayout hideHeader={hideHeader}>{steps[currentStep]()}</AuthLayout>
      )}
    </RegisterContext.Provider>
  );
};

export default RegisterContext;

export const useRegisterContext = () => {
  const context = React.useContext(RegisterContext);
  if (context === undefined) {
    throw new Error(
      "useRegisterContext must be used within a RegisterContextProvider"
    );
  }
  return context;
};
