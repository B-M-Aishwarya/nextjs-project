import {
  LoginApi,
  UsersApi,
  LoginLoginAccessTokenRequest,
  UsersRegisterUserRequest,
  Token,
  UserPublic,
} from "@/lib/api/generated";
import { getConfiguration } from "@/lib/apiClient";

const loginApi = new LoginApi(getConfiguration());
const usersApi = new UsersApi(getConfiguration());

async function parseError(err: any): Promise<Error> {
  if (err.response) {
    try {
      const data = await err.response.json();
      if (data?.detail) {
        const message = Array.isArray(data.detail)
          ? data.detail.map((d: any) => d.msg).join(", ")
          : data.detail;
        return new Error(message);
      }
    } catch {
      return new Error(err.message || "Unknown API error");
    }
  }
  return new Error(err.message || "Unknown error");
}

export const authApi = {
  login: async (payload: LoginLoginAccessTokenRequest): Promise<Token> => {
    try {
      return await loginApi.loginLoginAccessToken(payload);
    } catch (err: any) {
      throw await parseError(err);
    }
  },
  signup: async (payload: UsersRegisterUserRequest): Promise<UserPublic> => {
    try {
      return await usersApi.usersRegisterUser(payload);
    } catch (err: any) {
      throw await parseError(err);
    }
  },
};
