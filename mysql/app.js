import "dotenv/config";
import mysql from "mysql2/promise";

// 1: connect to mysql server
const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: process.env.MYSQL_PASSWORD,
    database: "practice_db",
});

console.log("MySQL Connected Successfully!");

// 2: we need to create a db
//db.execute("create database practice_db"); <--- After creating the database, we commented out this section to prevent duplicate creation.
//console.log("DB Created Successfully. ✅✅✅");
console.log(await db.execute("show databases")); //<--- showing all available databases.

// 3: now we need to create table



// 4: Now let's permform CRUD