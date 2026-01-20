export class PetDto {
    _id:string
    name:string
    age:number
    specie:string
    idUser:string
  }
  
export  class CreatePetDto {
    name:string
    age: number
    specie:string
    idUser:string
  }
  
  
export  class UpdatePetDto {
    name?:string
    age?: number
    specie?:string
    idUser?:string
  }
  