import { apiClient } from "./client"
import { setRuntimeDemoMode } from "@/lib/demo"
import type { HealthCheckResponse } from "@/types"

export const systemApi = {
  getHealth: async (): Promise<HealthCheckResponse> => {
    const res = await apiClient.get<HealthCheckResponse>("/health")
    if (res && typeof res.demo_mode === "boolean") {
      setRuntimeDemoMode(res.demo_mode)
    }
    return res
  },
}
