# Inventory Management System

A simple full-stack application for managing products in an inventory. A comprehensive full-stack pet project demonstrating: a simple React UI, an Express API, a PostgreSQL database, Docker containerization, and effective AI usage.

## 🛠 Technologies Used
* **Frontend:** React (Vite), Ant Design
* **Backend:** Node.js, Express.js
* **Database:** PostgreSQL, Prisma ORM
* **Infrastructure:** Docker, Docker Compose

## 🚀 How to Run the Project
The entire project is containerized. You only need Docker installed on your machine.

1. Clone the repository:
```bash
   git clone https://github.com/La3ert/inventory-mini-system
   cd inventory-mini-system

```

2. Start the application:

```bash
   docker-compose up --build

```

3. Access the application:
* **Frontend UI:** http://localhost:3000
* **Backend API:** http://localhost:4000



## 📡 API Endpoints

The Express backend provides a RESTful API for managing products:

* `GET /products` - Fetch a list of all products.
* `POST /products` - Create a new product. (Status is calculated automatically).
* `PATCH /products/:id` - Update specific fields of a product (e.g., quantity or price). If the quantity is updated, the stock status is automatically recalculated.
* `DELETE /products/:id` - Remove a product from the database.

## 🗄️ Database Description

The application uses a **PostgreSQL** relational database, managed and accessed via **Prisma ORM**.
It contains a single `Product` model with the following structure:

* `id` (UUID, Primary Key)
* `name` (String)
* `quantity` (Int)
* `price` (Float)
* `description` (String, Optional)
* `status` (String - e.g., 'In Stock', 'Low Stock', 'Out of Stock')
* `createdAt` & `updatedAt` (DateTime)

## 🐳 Docker Description

The application is orchestrated using `docker-compose.yml`, which spins up three interconnected services:

1. **`postgres`**: The database instance using the official PostgreSQL image.
2. **`backend`**: A Node.js container that runs the Express API and connects to the database.
3. **`frontend`**: A Node.js container that serves the Vite React application.

## ✅ What is Completed

* Full CRUD functionality (Create, Read, Update, Delete) for products.
* Form validation using Ant Design.
* Optimized inline quantity editing (saves on 'Blur' or 'Enter' to reduce API calls).
* Automatic status calculation on the backend based on product quantity.
* Complete Docker containerization of the entire stack.

---

## 🛠️ Development Workflow & Tooling

To accelerate the development process, I leveraged AI coding assistants (like Google Gemini) to generate boilerplate UI components with Ant Design and draft basic Express.js REST routes.

This approach allowed me to focus on architectural decisions and complex custom logic. For example:
* **API Optimization:** While the AI initially suggested using `PUT` methods for updates, I manually refactored the routes and fetch requests to use `PATCH` for more efficient partial updates.
* **State Management:** I manually implemented and debugged the local state synchronization for the inline quantity editor, ensuring it only triggers backend updates on 'Blur' or 'Enter' without causing unnecessary global re-renders.