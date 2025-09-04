import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SupportTicket } from './support-ticket.entity';
import { ID } from '@vendure/core';
import { CreateSupportTicketInput, UpdateSupportTicketInput } from './types';

@Injectable()
export class SupportTicketService {
  constructor(
    @InjectRepository(SupportTicket) private supportTicketRepository: Repository<SupportTicket>,
  ) {}

  findAll(): Promise<SupportTicket[]> {
    return this.supportTicketRepository.find();
  }

  findOne(id: ID): Promise<SupportTicket | null> {
    return this.supportTicketRepository.findOne({ where: { id: Number(id) } });
  }

  async create(input: CreateSupportTicketInput): Promise<SupportTicket> {
    const { customerId, ...rest } = input;

    const newTicket = this.supportTicketRepository.create({
        ...rest,
        priority: input.priority || 'Normal',
        status: input.status || 'Open',
        customerId: customerId ? Number(customerId) : null,
    });
    return this.supportTicketRepository.save(newTicket);
  }

  async update(input: UpdateSupportTicketInput): Promise<SupportTicket | null> {
    const { id, ...rest } = input;
    await this.supportTicketRepository.update(Number(id), rest);
    return this.findOne(id);
  }
}