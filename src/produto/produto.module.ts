import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Produtos } from './entities/produto.entities';
import { Categorias } from '../categoria/entities/categoria.entities';
import { ProdutoController } from './controller/produto.controller';
import { ProdutoService } from './services/produto.service';

@Module({
  imports: [TypeOrmModule.forFeature([Produtos, Categorias])],
  controllers: [ProdutoController],
  providers: [ProdutoService],
  exports: [TypeOrmModule],
})
export class ProdutoModule {}
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm'; 
