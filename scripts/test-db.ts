import { Client } from 'pg';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

async function testConnection(): Promise<void> {
  const client = new Client({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    user: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'admin',
    database: process.env.DB_NAME || 'colors',
  });
 

  try {
    await client.connect();
    const result = await client.query('SELECT NOW() AS current_time');
    console.log('Database connection successful!');
    console.log('Server time:', (result.rows[0] as { current_time: string }).current_time);
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  } finally {
    await client.end();
  }
}

void testConnection();
