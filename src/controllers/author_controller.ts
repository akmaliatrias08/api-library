import { Request, Response } from "express";
import { Author } from "../entities/Author";
import { AuthorService } from "../services/author_service";

async function createAuthor(req: Request, res: Response){
    try {
        const requset = req.body
        const author: Partial<Author> = {
            nama_belakang: requset.nama_belakang, 
            nama_depan: requset.nama_depan, 
            tanggal_lahir: requset.tanggal_lahir
        }

        const authors = await AuthorService.createAuthor(author);
        res.status(201).json({ data: author });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}

async function getAllAuthor(req: Request, res: Response){
    try {
        const authors = await AuthorService.getAll();
        res.status(200).json({ data: authors });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}

export const AuthorController = {
    createAuthor, 
    getAllAuthor
}