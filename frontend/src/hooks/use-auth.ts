import { useEffect } from "react"
import { useUserStore } from "@/store/user-store"
import { useQuery } from "@tanstack/react-query"
import { getMe } from "@/api/auth/get-me"

export function useAuth() {
  const { user, isAuthenticated, setUser } = useUserStore()

  const { data, isLoading, isError } = useQuery({
    queryKey: ["user"],
    queryFn: async () => await getMe(),
    retry: false,
    refetchOnWindowFocus: false,
  })

  useEffect(() => {
    if (data) {
      setUser(data)
    }
  }, [data, setUser])

  return {
    user,
    isAuthenticated,
    isLoading,
    isError,
  }
}
