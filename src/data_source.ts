import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Category } from './entities/Category';
import { Author } from './entities/Author';
import { Book } from './entities/Book';
import { Book_Category } from './entities/Book_category';
import { Publisher } from './entities/Publisher';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'ep-lively-sun-a1m8eu55-pooler.ap-southeast-1.aws.neon.tech',
  port: 5432,
  username: 'neondb_owner',
  password: 'npg_iHzy5tj4vNMr',
  database: 'neondb',
  synchronize: true, // only for dev
  ssl:true,
  logging: true,
  entities: [ Category, Author, Publisher, Book, Book_Category ],
});
