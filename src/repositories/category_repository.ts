import { AppDataSource } from "../data_source";
import { Category } from "../entities/Category";

// ini bawaan typeorm (supaya bisa interaksi sama model/table)
const categoryRepo = AppDataSource.getRepository(Category) 

// find by id 
async function findById(id: string): Promise<Category|null>{
    try {
        const category = await categoryRepo.findOne({
            where: { category_id: id }
        })

        return category
    } catch (error: any) {
        throw new Error(error)
    }
}

// find all
async function findAll(): Promise<Category[]>{
    try {
        const categories = await categoryRepo.find();
        return categories
    } catch (error: any) {
        throw new Error(error)
    }
}

async function create(data: Partial<Category>): Promise<string>{
    try {
       const create = await categoryRepo.insert(data);
       return create.identifiers[0].category_id
    } catch (error: any) {
        throw new Error(error)
    }
}

// update
async function updateById(
    id: string, 
    data: Partial<Category>
): Promise<Category|null>{
    try {
        const update = await categoryRepo.update(id, {
            nama_category: data.nama_category, 
            deskripsi_category: data.deskripsi_category
        })

        console.log("HASIL UPDATE: ", update);
        
        return findById(id)
    } catch (error: any) {
        throw new Error(error)
    }
}

//delete 
async function deleteById(id: string): Promise<void>{
    try {
        await categoryRepo.delete(id)
    } catch (error: any) {
        throw new Error(error)
    }
}

// repository yang kita buat sendiri (berisi query ke model/table)
export const CategoryRepository = { 
    findAll, 
    findById,
    create, 
    updateById
}