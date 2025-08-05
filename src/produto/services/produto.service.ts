import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Produtos } from '../entities/produto.entities';
import { Categorias } from '../../categoria/entities/categoria.entities';
import { CategoriaService } from '../../categoria/services/categoria.service';

@Injectable()
export class ProdutoService {
  constructor(
    @InjectRepository(Produtos)
    private produtoRepository: Repository<Produtos>,
    private categoriaService: CategoriaService
  ) {}

  async create(produto: Produtos): Promise<Produtos> {
   await this. categoriaService.findOne(produto.categoria.id);
    return await this.produtoRepository.save(produto);
  }

  async findAll(): Promise<Produtos[]> {
    return await this.produtoRepository.find({ relations: ['categoria'] });
  }

  async findOne(id: number): Promise<Produtos> {
    const produto = await this.produtoRepository.findOne({
      where: { id },
      relations: ['categoria'],
    });
    if (!produto) {
      throw new NotFoundException(`Produto com ID ${id} não encontrado`);
    }
    return produto;
  }

  async update(id: number, produto: any): Promise<Produtos> {
    const produto_id = await this.findOne(id);
    if (!produto_id) 
      throw new NotFoundException(`Produto com ID ${id} não encontrado`);
  await this. categoriaService.findOne(produto.categoria.id);
    return await this.produtoRepository.save(produto);}

  async remove(id: number): Promise<void> {
    const produto = await this.findOne(id);
    await this.produtoRepository.remove(produto);
  }
}
