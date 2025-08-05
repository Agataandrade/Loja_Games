import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Param, 
  Put, 
  Delete 
} from '@nestjs/common';
import { CategoriaService } from '../services/categoria.service';

@Controller('categorias')
export class CategoriaController {
  constructor(private readonly categoriaService: CategoriaService) {}

  @Post()
  create(@Body() categoria: any) {
    return this.categoriaService.create(categoria);
  }

  @Get()
  findAll() {
    return this.categoriaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.categoriaService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() categoria: any,
  ) {
    return this.categoriaService.update(id, categoria);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.categoriaService.remove(id);
  }
}
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';  
import { Produtos } from '../../produto/entities/produto.entities';