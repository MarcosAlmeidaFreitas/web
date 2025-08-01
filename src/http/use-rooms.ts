import { useQuery } from "@tanstack/react-query"
import type { GetRoomsResponse } from "./types/get-rooms-response"
import { baseUrl } from "./types/base-url"

export function useRooms() {
  return useQuery({
    //nomeando a requisição
    queryKey: ['get-rooms'],
    //fazendo a requisição
    queryFn: async () => {
      const response = await fetch(baseUrl)

      //tipando com o GetRoomsAPIResponse
      const result: GetRoomsResponse = await response.json()

      return result
    },
  })
}