import { Request, Response } from "express";
import { CategoryService } from "../services/category_service";
import { Category } from "../entities/Category";


// satu file hanya menjalankan satu fungsi, 
async function getById(req: Request, res: Response){
    try {
        const id = req.params.id //validasi id harus dengan for uuid
        const result = await CategoryService.getOneCategoryById(id)

        res.status(200).json({ status: "success", data : result }) 
    } catch (error: any) {
        res.status(500).json({ error: error.message })
    }
}

async function getAll(req: Request, res: Response){
    try {
        const result = await CategoryService.getAllCategory() //panggil service di dalam controller
        // code 200 : OK
        res.status(200).json({ status: "success", data : result }) 
    } catch (error: any) {
        res.status(500).json({ error: error.message })
    }
}

async function create(req: Request, res: Response){
    try {
        // jagain supaya data yang masuk hanya yang dibutuhkan
        const category: Partial<Category> = {
            nama_category: req.body.nama_category,
            deskripsi_category: req.body.deskripsi_category 
        }

        const result = await CategoryService.createCategory(category)
      
        //ambil data dari req.body
        //code 201 : CREATED
        res.status(201).json({ data : result })  
    } catch (error: any) {
        res.status(500).json({ error: error.message })
    }
}

async function updateById(req: Request, res: Response){
    try {
        const id = req.params.id
        const body = req.body

        const data: Partial<Category> = {
            nama_category: body.nama_category, 
            deskripsi_category: body.deskripsi_category
        }

        const result = await CategoryService.updateCategoryById(id, data)
        res.status(200).json({message: "success update", data: result})
    } catch (error: any) {
        res.status(500).json({ error: error.message })
    }
}

export const CategoryController = {
    getAll, 
    getById,
    create,
    updateById
}
