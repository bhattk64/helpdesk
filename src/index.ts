import 'dotenv/config';
import { bootstrap, bootstrapWorker, runMigrations } from '@vendure/core';
import { config } from './vendure-config';

async function start() {
  try {
    if (process.argv[2] === 'worker') {
      await bootstrapWorker(config);
    } else {
      await runMigrations(config);
      await bootstrap(config);
    }
  } catch (err) {
    console.error(err);
  }
}

start();
