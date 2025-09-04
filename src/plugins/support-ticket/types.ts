import { ID } from '@vendure/core';

export interface CreateSupportTicketInput {
    subject: string;
    message: string;
    priority?: string;
    status?: string;
    customerId?: ID;
}

export interface UpdateSupportTicketInput {
    id: ID;
    subject?: string;
    message?: string;
    priority?: string;
    status?: string;
}