
import pg from "pg";
const { Pool } = pg;

const connectionString = "postgresql://neondb_owner:npg_1n2WIKUPHjeN@ep-noisy-thunder-a2i09e2e-pooler.eu-central-1.aws.neon.tech/neondb?sslmode=require";

async function test() {
    const pool = new Pool({ connectionString });
    try {
        console.log("Connecting to database...");
        const client = await pool.connect();
        console.log("Connected successfully!");
        const res = await client.query('SELECT NOW()');
        console.log("Query result:", res.rows[0]);
        client.release();
    } catch (err) {
        console.error("Connection failed:", err);
    } finally {
        await pool.end();
    }
}

test();
