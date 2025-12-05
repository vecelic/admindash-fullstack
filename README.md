# 📊 AdminDash - Full Stack Analytics Platform

![Project License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/Frontend-React-61DAFB.svg?style=flat&logo=react&logoColor=black)
![Node](https://img.shields.io/badge/Backend-Node.js-339933.svg?style=flat&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Server-Express-000000.svg?style=flat&logo=express&logoColor=white)
![Tailwind](https://img.shields.io/badge/Style-Tailwind_CSS-38B2AC.svg?style=flat&logo=tailwind-css&logoColor=white)

> A modern, responsive dashboard application designed to visualize business metrics, manage customer data, and track orders in real-time. Built with a decoupled architecture using React for the interface and a Node.js/Express REST API for data management.

![Dashboard Preview](./client/public/preview.png) 

## 🚀 Key Features

* **Dynamic Analytics:** The Overview page automatically recalculates Total Revenue, Active Users, and Sales volume based on transactional data.
* **Customer Management:** Full capability to **Add** and **Delete** customers, with optimistic UI updates for a seamless user experience.
* **Data Visualization:** Interactive charts implemented with Recharts to visualize revenue trends.
* **RESTful API:** A custom-built Express server handling data persistence (in-memory) and business logic.
* **Responsive Design:** Fully adaptive UI built with Tailwind CSS, ensuring usability across desktop and mobile devices.

## 🛠️ Tech Stack

### Frontend (Client)
* **Core:** React.js (Vite)
* **Styling:** Tailwind CSS
* **Charts:** Recharts
* **Icons:** Lucide React
* **State Management:** React Hooks (`useState`, `useEffect`)

### Backend (Server)
* **Runtime:** Node.js
* **Framework:** Express.js
* **Middleware:** CORS, Body-Parser
* **Architecture:** REST API

## 📂 Project Structure

This project follows a clear separation of concerns:

```bash
dashboard-fullstack/
├── client/                 # React Frontend Application
│   ├── src/
│   │   ├── components/     # Reusable UI components (StatCard, etc.)
│   │   ├── App.jsx         # Main application logic & State
│   │   └── ...
├── server/                 # Node.js Backend Application
│   ├── server.js           # API Endpoints & Business Logic
│   └── package.json
└── README.md

⚡ Getting Started

Follow these steps to set up the project locally.
Prerequisites

    Node.js (v14 or higher)

    npm or yarn

1. Clone the Repository
Bash

git clone [https://github.com/vecelic/admindash-fullstack.git](https://github.com/vecelic/admindash-fullstack.git)
cd admindash-fullstack

2. Setup & Start the Backend

The backend runs on port 5000 by default.
Bash

cd server
npm install
node server.js

Output: Backend Server running on http://localhost:5000
3. Setup & Start the Frontend

Open a new terminal window/tab, navigate to the client folder:
Bash

cd client
npm install
npm run dev

Access the application at http://localhost:5173 (or the port shown in your terminal).
📡 API Reference

The backend exposes the following REST endpoints:
Method	Endpoint	Description
GET	/api/dashboard/stats	Returns calculated revenue, active users, and sales count.
GET	/api/customers	Retrieves the list of all customers.
POST	/api/customers	Creates a new customer (Body: {name, email, role}).
DELETE	/api/customers/:id	Removes a customer by ID.
GET	/api/orders	Retrieves the list of recent orders.
POST	/api/orders	Creates a new order transaction.

🔮 Future Improvements

To further scale this application, the following features are planned:
* **Database Integration:** Migrate from in-memory storage to MongoDB or PostgreSQL for persistent data.
* **Authentication:** Implement JWT (JSON Web Tokens) for secure login and protected routes.
* **Edit Functionality:** Enable full updating (PUT requests) for customer profiles.
* **Order Management:** Implement delete functionality for orders to handle failed or erroneous transactions.
👤 Author

Bruno Vecelic