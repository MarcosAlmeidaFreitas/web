/* quando fazemos uma requisição para api através do @tanstack o retorno fica do tipo any, por isso fazemos esse tipo para que o retorno
fique com um tipo */
export type GetRoomsResponse = Array<{
  id: string
  name: string
  questionsCount: number
  createdAt: string
}>