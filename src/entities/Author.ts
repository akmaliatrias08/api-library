import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Book } from "./Book";

@Entity('author')
export class Author {
    @PrimaryGeneratedColumn('uuid')
    author_id: string

    @OneToMany(() => Book, (book) => book.author)
    books: Book[]

    @Column({
        type: 'varchar', 
        length: 100
    })
    nama_depan: string

    @Column({
        type: 'varchar', 
        length: 100
    })
    nama_belakang: string

    @Column({
        type: 'date', 
    })
    tanggal_lahir: Date
}