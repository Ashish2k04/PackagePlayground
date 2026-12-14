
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


