
import { BaseEntity } from '../../../base.entity';
import { User } from 'src/user/entities/user.entity';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';

@Entity('Bookmark')
export class Bookmark extends BaseEntity {
  @Column()
  title: string;

  @Column()
  url: string;

  @Column()
  description: string;

  @ManyToOne(() => User, { })
  @JoinColumn()
  user: User;


}
