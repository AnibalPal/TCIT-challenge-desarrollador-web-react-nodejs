import "../src/config/env.ts";
import { readFile } from "node:fs/promises";
import { Client } from "pg";

const createTestDb = async () => {
    const dbNameForConection = "postgres";
    const dbNameToCreate = process.env.DB_NAME?.toLowerCase();

    // Create the database if it does not exist
    const admin = new Client({
        host: process.env.DB_HOST,
        database: dbNameForConection,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD
    })
    await admin.connect();

    try {
        const result = await admin.query(
            "SELECT 1 FROM pg_database WHERE datname = $1",
            [dbNameToCreate]
        );
        
        if (result.rows.length <= 0) {
            // Unsafe for sql injection but will leave here since it's only used in this part of the code
            await admin.query(`CREATE DATABASE ${dbNameToCreate}`);
            console.log(`Database ${dbNameToCreate} created`);
        } else {
            console.log(`Database ${dbNameToCreate} already exists`);
        }
    } catch(err) {
        throw new Error("Error creating the test database");
    } finally {
        await admin.end();
    }
}

const setupTestDb = async () => {
    const dbName = process.env.DB_NAME?.toLowerCase();
    
    console.log(`Populating database: ${dbName}`)
    
    if (!dbName) throw new Error("No env variable set");
    if (!dbName.endsWith("_test")) throw new Error("Trying to seed a non test database");

    const client = new Client({
        host: process.env.DB_HOST,
        database: dbName,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD
    })
    await client.connect();

    try {
        const seedSql = await readFile("scripts/test-seed.sql", "utf-8");
        await client.query(seedSql);
        console.log("Test database seeded")
    } catch (err) {
        throw new Error("Error seeding the database" + err);
    }
    finally {
        await client.end();
    }
}

await createTestDb();
setupTestDb().catch((err) => {
    console.error(err);
    process.exit(1);
})
