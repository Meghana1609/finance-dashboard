# Finance Dashboard UI

## Overview

This project is a simple finance dashboard built using React. It allows users to track their financial activity, view transactions, and gain insights into spending patterns.

## Features

### Dashboard Overview

* Displays total balance, income, and expenses
* Values are dynamically calculated from transaction data

### Transactions Section

* Displays a list of transactions with date, category, type, and amount
* Includes:

  * Search functionality (by category)
  * Filter (All / Income / Expense)

### Role-Based UI

* Viewer: Can only view data
* Admin: Can view data and see "Add Transaction" button

### Insights

* Shows highest spending category
* Displays total spent in that category
* Provides a simple spending insight

## Technologies Used

* React (Vite)
* JavaScript
* CSS (inline styling)

## How to Run

1. Install dependencies:
   npm install

2. Run the project:
   npm run dev

3. Open in browser:
   http://localhost:5173

## Approach

The application is built using React functional components and hooks. State is managed using useState. Transaction data is stored as mock data and processed dynamically using JavaScript array methods like filter and reduce.

## Future Improvements

* Add charts (pie/line)
* Add transaction form (CRUD operations)
* Improve UI using Tailwind or Material UI
* Add local storage persistence
