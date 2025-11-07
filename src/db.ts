import { Pool } from 'pg';

let env = process.env.POSTGRES_URL

const pool = new Pool({
    connectionString: env,
});

export const query = (text: string, params?: any[]) => pool.query(text, params);