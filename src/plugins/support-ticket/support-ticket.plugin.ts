import { PluginCommonModule, VendurePlugin } from '@vendure/core';
import { SupportTicket } from './support-ticket.entity';
import { supportTicketAdminApiExtensions } from './support-ticket.graphql';
import { SupportTicketResolver } from './support-ticket.resolver';
import { SupportTicketService } from './support-ticket.service';
import { TypeOrmModule } from '@nestjs/typeorm';

@VendurePlugin({
  imports: [
      PluginCommonModule,
      TypeOrmModule.forFeature([SupportTicket])
  ],
  entities: [SupportTicket],
  adminApiExtensions: {
    schema: supportTicketAdminApiExtensions,
    resolvers: [SupportTicketResolver],
  },
  providers: [SupportTicketService],
})
export class SupportTicketPlugin {}