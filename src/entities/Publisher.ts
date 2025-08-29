import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Book } from "./Book";

@Entity('publisher')
export class Publisher {
    @PrimaryGeneratedColumn('uuid')
    publisher_id: string;

    @OneToMany(() => Book, (book) => book.publisher)
    books: Book[]

    @Column({
        type: 'varchar', 
        length: 100,
    })
    nama_penerbit: string

    @Column({ type: 'text' })
    alamat_penerbit: string

    @Column({
        type: 'varchar', 
        length: 13,
    })
    telepon_penerbit: string
}