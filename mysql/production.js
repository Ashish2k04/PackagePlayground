import "dotenv/config";
import fs from "node:fs";
import mysql from "mysql2/promise";
import { log } from "node:console";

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




