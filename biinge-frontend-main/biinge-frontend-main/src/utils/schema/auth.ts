import { object, string, lazy } from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const emailRegex =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

const numeric = /^[0-9]+$/;

const email = () =>
  string()
    .matches(emailRegex, "Valid email required")
    .required("Email is required");

export const signInSchema = yupResolver(
  object().shape({
    email: email(),
  })
);
