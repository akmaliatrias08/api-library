import { Author } from "../entities/Author";
import { AuthorRepository } from "../repositories/author_respository";

async function createAuthor(data: Partial<Author>): Promise<string>{
    const result = await AuthorRepository.create(data)
    return result
}

async function getAll(): Promise<Author[]>{
    const authors = await AuthorRepository.findAll()
    return authors
}

export const AuthorService = {
    createAuthor, 
    getAll
}