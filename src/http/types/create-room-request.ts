/* quando fazemos uma request para api através do @tanstack o retorno fica do tipo any, por isso fazemos esse tipo para que o retorno
fique com um tipo */
export type CreateRoomRequest = {
  name: string
  description: string 
}