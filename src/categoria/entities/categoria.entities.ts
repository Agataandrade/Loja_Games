import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Produtos } from '../../produto/entities/produto.entities';

@Entity()
export class Categorias {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToMany(() => Produtos, (produto) => produto.categoria)
  produtos: Produtos[];
}
