// src/user/user.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, Generated } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';

@Entity('users') // Specifies the table name
export class User {
  // - Id: Autogenerate primary key
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'uuid',
    unique: true,
  })
  @Generated('uuid')
  uniqueId: string;

  // - joiningDate: default value of the current timestamp.
  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  joiningDate: Date;

  @Column({
    type: 'varchar',
    length: 30,
    default: 'Unknown',
  })
  country: string;

  // User 1
  @Column({
    type: 'varchar',
    length: 30,
    default: '',
  })
  fullName: string;
}
