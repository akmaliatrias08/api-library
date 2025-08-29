import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Author } from "./Author";
import { Publisher } from "./Publisher";
import { Book_Category } from "./Book_category";

@Entity('book')
export class Book {
    @PrimaryGeneratedColumn('uuid')
    book_id: string

    @ManyToOne(() => Author, (author) => author.books)
    @JoinColumn({ name: "author_id" })
    author: Author

    @ManyToOne(() => Publisher, (publisher) => publisher.books)
    @JoinColumn({ name: "publisher_id" })
    publisher: Publisher

    @OneToMany(() => Book_Category, (book_category) => book_category.book)
    book_categories: Book_Category[]

    @Column(
        {
            type: 'varchar', 
            length: 500
        }
    )
    judul: string

    @Column(
        {
            type: 'varchar', 
            length: 100
        }
    )
    isbn: string

    @Column(
        {
            type: 'char', 
            length: 4
        }
    )
    tahun_terbit: string

    @Column(
        {
            type: 'int', 
        }
    )
    jumlah_halaman: number

    @Column(
        {
            type: 'text', 
        }
    )
    sinopsis: string

     @Column(
        {
            type: 'int', 
        }
    )
    stok: number
}