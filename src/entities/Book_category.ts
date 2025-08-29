import { Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Book } from "./Book";
import { Category } from "./Category";

@Entity('book_category')
export class Book_Category {
    @PrimaryGeneratedColumn('uuid')
    book_category_id: string

    @ManyToOne(() => Book, (book) => book.book_categories)
    @JoinColumn({ name: "book_id" })
    book: Book;

    @ManyToOne(() => Category, (category) => category.book_categories)
    @JoinColumn({ name: "category_id" })
    category: Category;
}
