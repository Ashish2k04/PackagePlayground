import "dotenv/config";
import mysql from "mysql2/promise";

// 1: connect to mysql server
const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: process.env.MYSQL_PASSWORD,
    database: "practice_db",
    port: 3306,
    ssl: false,
    allowPublicKeyRetrieval: true
});

console.log("MySQL Connected Successfully!");

//2: we need to create a db
//db.execute("create database practice_db"); //<--- After creating the database, we commented out this section to prevent duplicate creation.
//console.log("DB Created Successfully. ✅✅✅");

//console.log(await db.execute("show databases")); //<--- showing all available databases.

// 3: now we need to create table

// await db.execute(`
//     create table users(
//     id INT AUTO_INCREMENT PRIMARY KEY,
//     username VARCHAR(50) NOT NULL,
//     gmail VARCHAR(50) NOT NULL UNIQUE
//     )
// `)

//console.log(await db.execute("SHOW TABLES FROM practice_db"));

// 4: Now let's permform CRUD 

//insert values in sql.. or you can say create value in table
// this is inline value storing method and its not recommended ❌
// await db.execute(`
//     INSERT INTO users(username, gmail) values("Mayank", "iamashishtiwari.js@gmail.com")  
// `)

// Using prepared statements is recommended to store values ✅
// await db.execute(`
//     INSERT INTO users(username, gmail) VALUES(?,?)  
// `, ["Ace", "ace2k4@gmail.com"])

// ---------------------------------------------------------------------------------

//read values in sql.. or you can say find() values in sql
// const [allUsers] = await db.execute((`SELECT * FROM users`));
// console.log(allUsers);

//Lets insert multiple values in sql.. or you can say create multiple values in table
// const values = [
//     ["Sanket", "sanket@gmail.com"],
//     ["Kush", "kush@gmail.com"],
//     ["Sangbid", "sangbid@gmail.com"],
// ];

// for inserting multiple values we use query not execute
// await db.query(`
//     INSERT INTO users(username, gmail) VALUES ?
// `, [values]);

//console.log(await db.execute("SELECT * FROM users"));

//let's select specific value from table.. 
// const [allUsers] = await db.execute(`SELECT * FROM USERS WHERE id="4"`);
// console.log(allUsers);

//let's delete specific value from table..
//  await db.execute(`
//     DELETE FROM users WHERE id="3"    
// `)

// console.log(await db.execute(`SELECT * FROM users`));


//lets update the values inside the table
await db.execute(`
    UPDATE users SET username="Kuldeep" WHERE id="2" 
`)
console.log(await db.execute(`SELECT * FROM users`));