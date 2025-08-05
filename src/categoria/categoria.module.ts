import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { Categorias } from './entities/categoria.entities'
import { CategoriaController } from './controller/categoria.controller';
import { CategoriaService } from './services/categoria.service';
import { ProdutoModule } from '../produto/produto.module';

@Module({
  imports: [TypeOrmModule.forFeature([Categorias]), ProdutoModule],
  controllers: [CategoriaController],
  providers: [ CategoriaService],
  exports: [TypeOrmModule],
})
export class CategoriaModule {}
