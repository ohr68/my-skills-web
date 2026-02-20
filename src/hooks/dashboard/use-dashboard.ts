import { useQuery } from "@tanstack/react-query"
import { getDashboard, type DashboardResponse } from "../../api/get-dashboard"

export function useDashboard() {
  return useQuery<DashboardResponse>({
    queryKey: ["dashboard"],
    queryFn: getDashboard
  })
}
