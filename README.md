# SpendWise – Personal Expense Tracker

SpendWise is a web-based personal expense tracking application designed to help users record, manage, and monitor their daily expenses through a simple and user-friendly interface.

The application uses a React frontend, a Node.js and Express.js backend, and a PostgreSQL database to provide persistent expense storage and management.

## Features

- **Add Expenses** – Record expenses with a title, amount, and category.
- **View Expenses** – Display recorded expenses in an organized list.
- **Delete Expenses** – Remove unwanted expense records.
- **Expense Summary** – Calculate and display the total of recorded expenses.
- **Persistent Storage** – Store expense records in PostgreSQL so they remain available after refreshing the application.
- **Responsive Interface** – Use a clean interface designed for convenient interaction.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| JavaScript | Application development |
| Node.js | Backend JavaScript runtime |
| Express.js | Backend REST API |
| PostgreSQL | Relational database |
| Axios | HTTP communication between frontend and backend |
| CSS | Application styling |

## Project Structure

```text
SpendWise-Expense-Tracker/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── expenseForm.jsx
│   │   │   ├── expenseList.jsx
│   │   │   └── summaryCard.jsx
│   │   ├── services/
│   │   │   └── expenseService.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── routes/
│   │   └── expenseRoutes.js
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Getting Started

Follow these instructions to run SpendWise locally.

### Prerequisites

Make sure you have installed:

- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/sinethrusira24/SpendWise-Expense-Tracker.git
```

Navigate into the project directory:

```bash
cd SpendWise-Expense-Tracker
```

### 2. Configure the Database

Create a PostgreSQL database named:

```sql
CREATE DATABASE expensetracker_db;
```

Connect to the database and create the expenses table:

```sql
CREATE TABLE expenses (
    id SERIAL PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    amount NUMERIC(10, 2) NOT NULL CHECK (amount > 0),
    category VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Configure the Backend

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory:

```env
DB_USER=your_postgresql_username
DB_HOST=localhost
DB_NAME=expensetracker_db
DB_PASSWORD=your_postgresql_password
DB_PORT=5432
PORT=5000
```

Replace the database credentials with your own PostgreSQL configuration.

Start the backend server:

```bash
npm run dev
```

The backend API will run at:

```text
http://localhost:5000
```

### 4. Configure the Frontend

Open a separate terminal and navigate to the client directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal (usually `http://localhost:5173`).

## API Endpoints

The backend exposes the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses` | Retrieve all expenses |
| POST | `/api/expenses` | Add a new expense |
| DELETE | `/api/expenses/:id` | Delete an expense by ID |

### Example Expense Object

```json
{
  "title": "Grocery Shopping",
  "amount": 2500.00,
  "category": "Food"
}
```

## Database Design

The application uses a PostgreSQL table named `expenses`.

| Column | Data Type | Description |
|---|---|---|
| id | SERIAL | Primary key |
| title | VARCHAR(100) | Expense title |
| amount | NUMERIC(10,2) | Expense amount |
| category | VARCHAR(50) | Expense category |
| created_at | TIMESTAMP | Record creation date and time |

## Security and Data Handling

- Database queries use parameterized SQL statements.
- Environment variables are used to store database configuration.
- The `.env` file is excluded from version control.
- The backend validates expense data before database operations.



