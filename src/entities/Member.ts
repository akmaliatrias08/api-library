import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('author')
export class Author {
    @PrimaryGeneratedColumn('uuid')
    member_id: string

    @Column({
        type: 'varchar', 
        length: 100
    })
    nama: string

    @Column({ type: 'text' })
    alamat: string

    @Column({
        type: 'varchar', 
        length: 13
    })
    telpon: string

    @Column({
        type: 'varchar', 
        length: 13
    })
    email: string

    @Column({
        type: 'date', 
    })
    tanggal_daftar: Date
}