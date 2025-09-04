import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { DataService, NotificationService, SharedModule } from '@vendure/admin-ui/core';
import { Router } from '@angular/router';
import gql from 'graphql-tag';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'support-ticket-create',
    template: `
    <form class="form" [formGroup]="form" (ngSubmit)="create()">
        <vdr-page-block>
            <vdr-action-bar>
                <vdr-ab-id></vdr-ab-id>
                <vdr-ab-right>
                    <vdr-button
                        buttonStyle="primary"
                        [disabled]="form.invalid || form.pristine"
                        (click)="create()"
                        >Create
                    </vdr-button>
                </vdr-ab-right>
            </vdr-action-bar>
        </vdr-page-block>
        <vdr-page-block>
            <vdr-card>
                <vdr-form-field label="Subject" for="subject">
                    <input id="subject" type="text" formControlName="subject" />
                </vdr-form-field>
                <vdr-form-field label="Message" for="message">
                    <textarea id="message" formControlName="message"></textarea>
                </vdr-form-field>
            </vdr-card>
        </vdr-page-block>
    </form>
    `,
    standalone: true,
    imports: [CommonModule, SharedModule, ReactiveFormsModule],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class SupportTicketCreateComponent {
    form: FormGroup;

    constructor(
        private formBuilder: FormBuilder,
        private dataService: DataService,
        private notificationService: NotificationService,
        private router: Router,
    ) {
        this.form = this.formBuilder.group({
            subject: ['', Validators.required],
            message: ['', Validators.required],
        });
    }

    create() {
        if (!this.form.dirty || this.form.invalid) {
            return;
        }

        const { subject, message } = this.form.value;

        this.dataService
            .mutate(
                gql`
                    mutation CreateSupportTicket($input: CreateSupportTicketInput!) {
                        createSupportTicket(input: $input) {
                            id
                            subject
                            message
                        }
                    }
                `,
                {
                    input: {
                        subject,
                        message,
                        priority: 'low',
                        status: 'new'
                    },
                },
            )
            .subscribe(
                () => {
                    this.notificationService.success('Support ticket created');
                    this.router.navigate(['/extensions/support-tickets']);
                },
                () => {
                    this.notificationService.error('Failed to create support ticket');
                },
            );
    }
}