# Online Book Store

Online Book Store built with React, Vite, Node.js, Express.js and MySQL.

## Project features

- View all books
- Search by book title or book accession number
- Add a book
- Edit a book
- Delete a book

## Book table fields

- `id` - auto-increment primary key used by the application
- `book_acc_no` - unique book accession number
- `book_title`
- `book_writer`
- `book_type`
- `price`
- `edition`
- `publisher`

## 1. Create the MySQL database

Open MySQL Workbench or the MySQL command line and run the SQL in:

`database/online_book_store.sql`

This creates the `online_book_store` database and its `books` table.

## 2. Configure the backend

Open the `server` folder and make a copy of `.env.example` named `.env`.

Enter the MySQL username and password for your own computer in `server/.env`.

Example:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_mysql_password
DB_NAME=online_book_store
```

Do not upload the `.env` file to GitHub.

Install the backend packages and start the server:

```powershell
cd server
npm install
npm run dev
```

The backend runs at `http://localhost:3000`.

## 3. Start the frontend

Open another terminal in the project folder and run:

```powershell
cd client
npm install
npm run dev
```

Open the local address shown by Vite, usually `http://localhost:5173`.

## 4. Check the frontend

Use the dashboard to add, view, search, edit and delete book records.

## Notes

- Node.js and MySQL must be installed on the computer.
- Start the backend from the `server` folder so `dotenv` loads `server/.env`.
- The backend uses port `3000` and the frontend uses Vite's default development port.
- The project does not include `node_modules`, build output, local Git history or database credentials. Run `npm install` in both `server` and `client` to install dependencies.
