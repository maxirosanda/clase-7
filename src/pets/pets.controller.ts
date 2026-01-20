import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PetsService } from './pets.service';
import { CreatePetDto,UpdatePetDto,PetDto } from './pets.interface';
import { Pet } from './pet.schema';



@Controller('pets')
export class PetsController {
  constructor(private readonly petsService: PetsService) {}

  @Post()
  create(@Body() createPet: CreatePetDto) {
    return this.petsService.create(createPet);
  }

  @Get()
   async findAll(): Promise <Pet[]> {
    const pets:Pet[] = await this.petsService.findAll();
    return  pets
  }

  @Get(':id')
  async findOne(@Param('id') id: string):Promise <Pet> {
    const pet:Pet = await this.petsService.findOne(id)
    return pet ;
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updatePet: UpdatePetDto): Promise <Pet> {
    const petUpdated:Pet = await this.petsService.update(id, updatePet)
    return petUpdated ;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.petsService.remove(+id);
  }
}
