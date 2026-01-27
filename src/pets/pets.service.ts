import { Injectable } from '@nestjs/common';
import { CreatePetDto, UpdatePetDto,PetDto} from './pets.interface';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Pet } from './pet.schema';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Types } from 'mongoose';


@Injectable()
export class PetsService {

  constructor(@InjectModel(Pet.name) private petModel: Model<Pet>) {}

  async create(createPet: CreatePetDto):Promise<Pet> {
    const pet:Pet = await this.petModel.create(createPet)
    return pet
    
  }

  async findAll(): Promise<Pet[]> {
    const pets = await this.petModel.find()
    return pets ;
  }

  async findOne(id: string): Promise<Pet> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('El id no es un ObjectId válido');
    }
    const pet:Pet | null = await this.petModel.findOne({_id:id})

    if(!pet){
      throw new NotFoundException('Recurso no encontrado');
    }
    return pet;
  }

  async update(id: string, updatePet: UpdatePetDto): Promise<Pet> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('El id no es un ObjectId válido');
    }
    const petUpdated = await this.petModel.findByIdAndUpdate(
      id,
      updatePet,
      { new: true }
    );

    if(!petUpdated){
      throw new NotFoundException('Recurso no encontrado');
    }
    return petUpdated;
  }

  remove(id: number) {
    return `This action removes a #${id} pet`;
    
  }
}
