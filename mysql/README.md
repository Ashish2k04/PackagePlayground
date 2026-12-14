
# MySQL Practice

A small learning space inside **PackagePlayground** where I practice connecting a Node.js application to MySQL and working with relational data.

This folder is part of my personal practice repository. The code is intentionally kept simple and includes SQL examples as I learn.

## What I'm practicing

- Connecting Node.js to MySQL using `mysql2/promise`
- Loading environment variables with `dotenv`
- Creating databases and tables
- Inserting records using prepared statements
- Reading and filtering records
- Inserting multiple records
- Updating and deleting records

## Tech Stack

- Node.js (ES modules)
- MySQL
- mysql2
- dotenv

## Project Structure

```text
mysql/
├── app.js
├── package.json
├── package-lock.json
├── .env.example
└── README.md
```

## Setup

### 1. Install dependencies

Open a terminal inside the `mysql` directory:

```bash
npm install
```

### 2. Create a MySQL database

Start your local MySQL server and execute:

```sql
CREATE DATABASE practice_db;
```

Create the users table:

```sql
USE practice_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    gmail VARCHAR(50) NOT NULL UNIQUE
);
```

### 3. Configure environment variables

Create a `.env` file inside this directory:

```env
MYSQL_PASSWORD=your_mysql_password
```

Never commit your actual database password.

### 4. Run the script

```bash
node app.js
```

The application connects to your local MySQL server using the `root` user and `practice_db` database.


## Concepts Covered

| Concept | Purpose |
|---|---|
| Connection | Connect Node.js with MySQL |
| CREATE DATABASE | Create a database |
| CREATE TABLE | Define table structure |
| INSERT | Add records |
| SELECT | Retrieve records |
| WHERE | Filter specific records |
| UPDATE | Modify existing records |
| DELETE | Remove records |
| Prepared Statements | Safely pass values into SQL queries |

## Notes

- Make sure MySQL is running before executing the application.
- The database and `users` table must exist before running queries that use them.
- Several examples in `app.js` are commented out so they can be enabled and practiced individually.
- The currently active query updates the username for the row with `id = 2` and then displays the users table.
- This is a local learning setup and not a production-ready database configuration.

## Learning Log

This folder will continue to grow as I explore more MySQL concepts and practice writing SQL queries with Node.js.

