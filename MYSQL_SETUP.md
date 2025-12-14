# MySQL Setup Guide

You need MySQL installed and running to use this application.

## Step 1: Install MySQL (If you haven't already)
- **Download**: [MySQL Community Server](https://dev.mysql.com/downloads/mysql/)
- **Install**: Run the installer.
  - Choose "Developer Default".
  - **Important**: During configuration, it will ask you to set a **Root Password**. Write this down! (e.g., `password123`).

## Step 2: Configure the Database
1.  Open **MySQL Workbench** (it comes with the installer).
2.  Click on your "Local instance" and enter the root password you just set.
3.  Open the file `stream-db/db/schema.sql` in Workbench (File -> Open SQL Script).
4.  Click the **Lightning Bolt** icon ⚡ to run the script. This creates the `stream_db` database and tables.
5.  Open `stream-db/db/seeds.sql` and run it the same way. This adds the sample movies.

## Step 3: Connect the App
1.  Go to the folder `stream-db/server`.
2.  Create a file named `.env`.
3.  Add your password there:
    ```env
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=YOUR_ROOT_PASSWORD_HERE
    DB_NAME=stream_db
    PORT=5000
    ```
4.  Restart the backend server (`node index.js`).

## Troubleshooting
- **Protocol error/Client does not support authentication**: This happens if you use the new caching_sha2_password authentication in MySQL 8 but the `mysql2` driver is old.
  - *Fix*: Login to MySQL Workbench and run:
    ```sql
    ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'your_password';
    FLUSH PRIVILEGES;
    ```
