import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Book_Category } from "./Book_category";

@Entity()
export class Category {
    @PrimaryGeneratedColumn('uuid')
    category_id: string;

    @OneToMany(() => Book_Category, (book_category) => book_category.category)
    book_categories: Book_Category[]

    @Column({
        type: 'varchar', 
        length: 100,
    })
    nama_category: string

    @Column({ type: 'text' })
    deskripsi_category: string
}