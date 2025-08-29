import { DataSource } from "typeorm";
import { AppDataSource } from "../data_source";
import { Author } from "../entities/Author";

const authorRepo = AppDataSource.getRepository(Author)

// :Promise<string> untuk ngasih tau type data dari return function
async function create(data: Partial<Author>): Promise<string>{ 
    const insert = await authorRepo.insert(data)
    return insert.identifiers[0].id //hasil return harus string karena <string>
}

async function findAll(): Promise<Author[]>{
    const authors = await authorRepo.find();
    return authors
}

export const AuthorRepository = {
    create, 
    findAll
}