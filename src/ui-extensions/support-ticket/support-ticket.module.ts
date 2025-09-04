import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule, addNavMenuSection } from '@vendure/admin-ui/core';
import { SupportTicketListComponent } from './support-ticket-list.component';
import { SupportTicketCreateComponent } from './support-ticket-create.component';

@NgModule({
  imports: [
    SharedModule,
    SupportTicketListComponent,
    SupportTicketCreateComponent,
    RouterModule.forChild([
      {
        path: '',
        component: SupportTicketListComponent,
      },
      {
        path: 'create',
        component: SupportTicketCreateComponent,
      }
    ]),
  ],
  providers: [
    addNavMenuSection(
      {
        id: 'support-tickets',
        label: 'Support Tickets',
        items: [
          {
            id: 'support-tickets-list',
            label: 'All Tickets',
            routerLink: ['/extensions/support-tickets'],
            icon: 'life-buoy',
          },
        ],
      },
      'sales'
    ),
  ],
})
export class SupportTicketModule {}