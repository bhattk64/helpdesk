import { compileUiExtensions } from '@vendure/ui-devkit/compiler';
import path from 'path';

console.log('Compiling Admin UI...');

compileUiExtensions({
    outputPath: path.join(__dirname, '..', 'admin-ui'),
    extensions: [
      {
          id: 'support-ticket-ui',
          extensionPath: path.join(__dirname, 'ui-extensions/support-ticket'),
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
})
.compile?.()
.then(() => {
     console.log('Admin UI compilation complete.');
    process.exit(0);
});