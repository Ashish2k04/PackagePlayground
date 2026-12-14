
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
