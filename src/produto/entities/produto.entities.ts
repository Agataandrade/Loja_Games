import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Categorias } from '../../categoria/entities/categoria.entities';

@Entity()
export class Produtos {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('decimal')
  price: number;

  @Column()
  description: string;

  @ManyToOne(() => Categorias, (categoria) => categoria.produtos)
  categoria: Categorias;
}
