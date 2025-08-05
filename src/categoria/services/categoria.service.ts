import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categorias } from '../entities/categoria.entities';

@Injectable()
export class CategoriaService {
  constructor(
    @InjectRepository(Categorias)
    private readonly categoriaRepository: Repository<Categorias>,
  ) {}

  async create(categoria: any): Promise<Categorias> {
  const categorias: Categorias[] = await this.categoriaRepository.find();
  return await this.categoriaRepository.save(categoria);
  }

  async findAll(): Promise<Categorias[]> {
    return await this.categoriaRepository.find({
      relations: ['produtos'], 
    });
  }

  async findOne(id: number): Promise<Categorias> {
    const categoria = await this.categoriaRepository.findOne({
      where: { id },
      relations: ['produtos'],
    });
    if (!categoria) {
      throw new NotFoundException(`Categoria com ID ${id} não encontrada`);
    }
    return categoria;
  }

  async update(id: number, categoria: any): Promise<Categorias> {
    const existente = await this.findOne(id);
    const atualizado = Object.assign(existente, categoria);
    return await this.categoriaRepository.save(atualizado);
  }

  async remove(id: number): Promise<void> {
    const categoria = await this.findOne(id);
    await this.categoriaRepository.remove(categoria);
  }
}
