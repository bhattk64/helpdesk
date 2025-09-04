import { compileUiExtensions } from '@vendure/ui-devkit/compiler';
import path from 'path';

export const SupportTicketUi = compileUiExtensions({
  outputPath: path.join(__dirname, '../../../admin-ui'),
  extensions: [
    {
      id: 'support-ticket-ui',
      extensionPath: path.join(__dirname, './'),
      ngModules: [
        {
          type: 'lazy',
          route: 'support-tickets',
          ngModuleFileName: 'support-ticket.module.ts',
          ngModuleName: 'SupportTicketModule',
        },
      ],
    },
  ],
});
