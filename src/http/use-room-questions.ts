import { useQuery } from '@tanstack/react-query'
import type { GetRoomQuestionsResponse } from './types/get-room-questions-response'

/* quando utilizamos parâmetros para obter alguma coisa do banco o tanstack cria um cache para obter aquela informação de
  forma mais rápida, e nessa história ele pode pegar do cache uma informação de outra sala, por isso é importante passar o 
  roomId dentro da queryKey para identificar a query de maneira correta e evitando o cache obter de forma errônea 
*/
export function useRoomQuestions(roomId: string) {
  return useQuery({
    queryKey: ['get-questions', roomId],
    queryFn: async () => {
      const response = await fetch(
        `http://localhost:3333/rooms/${roomId}/questions`
      )
      const result: GetRoomQuestionsResponse = await response.json()

      return result
    },
  })
}