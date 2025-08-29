import { Category } from "../entities/Category"
import { CategoryRepository } from "../repositories/category_repository"

async function getOneCategoryById(id: string): Promise<Category>{
    try {
        const category = await CategoryRepository.findById(id)
        if(!category){
            throw new Error(`Category with id ${id} is not found`)
        }

        return category
    } catch (error: any) {
       throw new Error(error)  
    }
}

async function getAllCategory(): Promise<Category[]> {
    return await CategoryRepository.findAll()
}

// dijadikan function supaya bisa di pakai berkali kali dan dipanggil kemana saja(konsep function)
function validateCategorydata(data: Partial<Category>): Partial<Category>{
    //nama_category
    if(typeof data.nama_category != 'string') throw new Error("key nama_category must be a string") // validasi tipe data
    if(data.nama_category.trim() == '') throw new Error("key nama_category cannot be empty")

    //deskripsi_category
    if(typeof data.deskripsi_category != 'string') throw new Error("key deskripsi_category must be a string")
    if(data.deskripsi_category.trim() == '') throw new Error("key deskripsi_category cannot be empty")
    if(data.deskripsi_category.length > 10) throw new Error("key deskripsi_category had maximal character 10")

    return data
}

async function createCategory(data: Partial<Category>): Promise<string>{
    try {
        validateCategorydata(data)
        return await CategoryRepository.create(data)
    } catch (error: any) {
       throw new Error(error) 
    }
}

async function updateCategoryById(id: string, data: Partial<Category>): Promise<Category|null>{
    try {
        // cari data berdasarkan id yang diapat -> apakah id nya benar 
        // kalau data nya engga dapet (error: datanya engga ketemu)
        await getOneCategoryById(id)
        validateCategorydata(data)

        // kalau data nya ada
        // update data berdasarkan id yang diterima
        return await CategoryRepository.updateById(id, data)
    } catch (error: any) {
       throw new Error(error)  
    }
}

async function deleteCategoryById(id: string){
    //validasi apakah data dengan id tersebut ada
    //kalau engga ada error

    //kalau ada lakukan delete
}

export const CategoryService = {
    getAllCategory, 
    getOneCategoryById,
    createCategory, 
    updateCategoryById
}