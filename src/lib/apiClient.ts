import Cookies from "js-cookie";
import { Configuration } from "@/lib/api/generated";
import { API_BASE_URL } from "@/lib/config";

export function getConfiguration(): Configuration {
  const token = Cookies.get("access_token");
  return new Configuration({
    basePath: API_BASE_URL,
    accessToken: token ? `Bearer ${token}` : undefined,
  });
}
