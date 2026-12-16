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

// await db.execute(`CREATE TABLE IF NOT EXISTS users(
//     id INT AUTO_INCREMENT PRIMARY KEY,
//     username VARCHAR(50) NOT NULL,
//     email VARCHAR(80) NOT NULL UNIQUE
// )`);

// const [rows] = await db.execute(`SHOW TABLES FROM practice_db`)
// console.log(rows)

//await db.execute(`INSERT INTO users(username, email) VALUES("Ashish Tiwari", "ashishtiwari.js@gmail.com")`);
// const [data] = await db.execute(`SELECT * FROM users`);
// console.log(data);

const values = [
    ["Prince Tiwari", "prince@gmail.com"],
    ["Kuldeep Tiwari", "kuldeep@gmail.com"],
    ["Mayank Tiwari", "mayank@gmail.com"]
]

await db.query(`
    INSERT INTO users(username, email) VALUES ?
`, [values])

const [data] = await db.execute(`SELECT * FROM users`);
console.log(data);




