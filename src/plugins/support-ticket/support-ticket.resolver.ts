import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { SupportTicketService } from './support-ticket.service';
import { CreateSupportTicketInput, UpdateSupportTicketInput } from './types';
import { SupportTicket } from './support-ticket.entity';
import { Allow, Permission } from '@vendure/core';

@Resolver()
export class SupportTicketResolver {
  constructor(private supportTicketService: SupportTicketService) {}

  @Query()
  @Allow(Permission.SuperAdmin)
  supportTickets(): Promise<SupportTicket[]> {
    return this.supportTicketService.findAll();
  }

  @Query()
  @Allow(Permission.SuperAdmin)
  supportTicket(@Args('id') id: number): Promise<SupportTicket | null> {
    return this.supportTicketService.findOne(id);
  }

  @Mutation()
  @Allow(Permission.SuperAdmin)
  createSupportTicket(@Args('input') input: CreateSupportTicketInput): Promise<SupportTicket> {
    return this.supportTicketService.create(input);
  }

  @Mutation()
  @Allow(Permission.SuperAdmin)
  updateSupportTicket(@Args('input') input: UpdateSupportTicketInput): Promise<SupportTicket | null> {
    return this.supportTicketService.update(input);
  }
}