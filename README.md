# StreamDB - Mini-Netflix Clone (DBMS Project)
A Full-Stack Streaming Service Application built with React, Node.js, and MySQL.

## Tech Stack
- **Frontend**: React, Vite, CSS
- **Backend**: Node.js, Express
- **Database**: MySQL

## Prerequisites
- **Node.js**: Install from [nodejs.org](https://nodejs.org/)
- **MySQL Server**: Install MySQL Workbench or similar.

## 1. Database Setup
1. Open your MySQL Client (Workbench/Command Line).
2. Create the database and tables by running the script in `db/schema.sql`.
3. Populate the database with test data by running the script in `db/seeds.sql`.

## 2. Backend Setup
1. Navigate to the `server` folder:
   ```bash
   cd stream-db/server
   ```
2. Create a `.env` file (copy `.env.example`) and add your MySQL password:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=YOUR_ACTUAL_PASSWORD
   DB_NAME=stream_db
   PORT=5000
   ```
3. Start the server:
   ```bash
   node index.js
   ```
   *You should see: "Server running on http://localhost:5000"*

## 3. Frontend Setup
1. Open a new terminal and navigate to the `client` folder:
   ```bash
   cd stream-db/client
   ```
2. Start the React development server:
   ```bash
   npm run dev
   ```
3. Open the link shown (usually `http://localhost:5173`) in your browser.

## Features to Demonstrate
- **Browse**: View movies and series on the home page.
- **Filter**: Click genre buttons (Action, Drama, etc.) to filter content via SQL.
- **Watch**: Click "Play" or click a movie card to add it to your Watch History.
- **History**: Go to the "History" page to see your viewing log (fetched from the `watch_history` table).

## License
This project is open source and available under the [MIT License](LICENSE).

