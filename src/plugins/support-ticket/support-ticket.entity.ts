import { Entity, Column } from 'typeorm';
import { VendureEntity } from '@vendure/core';

@Entity()
export class SupportTicket extends VendureEntity {
    constructor(input?: Partial<SupportTicket>) {
        super(input);
    }

    @Column()
    subject: string;

    @Column()
    message: string;

    @Column()
    status: string;

    @Column()
    priority: string;

    @Column({ type: 'int', nullable: true })
    customerId: number | null;

    @Column({ type: 'int', nullable: true })
    administratorId: number | null;
}