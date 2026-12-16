import "dotenv/config";
import fs from "node:fs";
import mysql from "mysql2/promise";

const db = await mysql.createConnection({
    host: process.env.TIDB_HOST,
    user: process.env.TIDB_USER,
    password: process.env.TIDB_PASSWORD,
    database: process.env.TIDB_DATABASE,
    port: process.env.TIDB_PORT,
    ssl: {
        ca: fs.readFileSync(process.env.TIDB_CA_PATH)
    }
})

//await db.execute("CREATE DATABASE IF NOT EXISTS practice_db");

await db.execute(`CREATE TABLE IF NOT EXISTS users(
    id AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(80) NOT NULL UNIQUE
)`);
console.log("Table Created!");



