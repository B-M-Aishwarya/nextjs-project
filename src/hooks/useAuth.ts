// src/hooks/useAuth.ts
"use client";

import { useMutation } from "@tanstack/react-query";
import { authApi } from "@/lib/api/authApi";
import {
  Token,
  UserPublic,
  LoginLoginAccessTokenRequest,
  UsersRegisterUserRequest,
} from "@/lib/api/generated";
import Cookies from "js-cookie";

export function useAuth() {
  const login = useMutation<Token, Error, LoginLoginAccessTokenRequest>({ 
  mutationFn: authApi.login, onSuccess: (data) => { 
  Cookies.set("access_token", data.accessToken, { secure: true }); }, });

  const signup = useMutation<UserPublic, Error, UsersRegisterUserRequest>({
    mutationFn: authApi.signup,
  });

  return { login, signup };
}
