import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, SharedModule } from '@vendure/admin-ui/core';
import gql from 'graphql-tag';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'support-ticket-list',
  standalone: true,
  imports: [CommonModule, SharedModule, RouterModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <vdr-page-block>
        <vdr-action-bar>
            <vdr-ab-right>
                <a class="button primary" [routerLink]="['../support-tickets/create']">
                    <clr-icon shape="plus"></clr-icon>
                    Create Support Ticket
                </a>
            </vdr-ab-right>
        </vdr-action-bar>
    </vdr-page-block>
    <vdr-page-block>
      <h1>Support Tickets</h1>
      <table>
        <tr>
          <th>ID</th>
          <th>Subject</th>
          <th>Message</th>
          <th>Status</th>
        </tr>
        <tr *ngFor="let ticket of tickets">
          <td>{{ ticket.id }}</td>
          <td>{{ ticket.subject }}</td>
          <td>{{ ticket.message }}</td>
          <td>{{ ticket.status }}</td>
        </tr>
      </table>
    </vdr-page-block>
  `,
})
export class SupportTicketListComponent {
  tickets: any[] = [];

  constructor(private dataService: DataService) {
    this.dataService
      .query(
        gql`
          query {
            supportTickets {
              id
              subject
              message
              status
            }
          }
        `
      )
      .mapStream((res: any) => res.supportTickets)
      .subscribe((tickets) => (this.tickets = tickets));
  }
}