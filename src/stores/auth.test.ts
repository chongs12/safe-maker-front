import { describe, expect, it } from "vitest";
import { useAuthStore } from "@/stores/auth";

describe("authStore", () => {
  it("登录与退出", () => {
    useAuthStore.getState().login("alice");
    expect(useAuthStore.getState().user?.name).toBe("alice");
    useAuthStore.getState().logout();
    expect(useAuthStore.getState().user).toBeNull();
  });
});
