import { Controller, Get, Post, Put, Param, Body, NotFoundException } from '@nestjs/common';
import { SupportTicketService } from './support-ticket.service';
import { SupportTicket } from './support-ticket.entity';

@Controller('support-tickets')
export class SupportTicketController {
  constructor(private readonly service: SupportTicketService) {}

  @Get()
  findAll(): Promise<SupportTicket[]> {
    return this.service.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<SupportTicket> {
    const ticket = await this.service.findOne(+id); // convert id to number
    if (!ticket) throw new NotFoundException('Ticket not found');
    return ticket;
  }

  @Post()
  create(
    @Body() input: { title: string; description: string; status?: string },
  ): Promise<SupportTicket> {
  return this.service.create({
    subject: input.title,
    message: input.description,
    status: input.status ?? 'open',
  });
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() input: { title?: string; description?: string; status?: string },
  ): Promise<SupportTicket> {
    const updated = await this.service.update({ id: +id, ...input });
    if (!updated) throw new NotFoundException('Ticket not found');
    return updated;
  }
}
