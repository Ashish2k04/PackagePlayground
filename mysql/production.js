import "dotenv/config";
import mysql from "mysql2/promise";

const db = await mysql.createConnection({
    host,
    user,
    password,
    database,
    port,
    ssl: {
        ca: fs.readFileSync()
    }
})