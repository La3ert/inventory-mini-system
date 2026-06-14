# Inventory Management System

A simple full-stack application for managing products in an inventory. This task demonstrates basic full-stack understanding: a simple React UI, an Express API, a PostgreSQL database, Docker containerization, and effective AI usage.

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
* `PATCH /products/:id` - Update specific fields of a product (e.g., quantity or price).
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

## 🤖 AI Usage Report

* **AI tool used:**
  Google Gemini
* **What I used AI for:**
  I used AI primarily as a coding assistant to generate boilerplate UI components (Ant Design modals, forms, and validation rules) and for creating basic Express.js REST routes.
* **2–3 example prompts:**
1. *"Create a modal window for adding a new product using Ant Design. It must contain 4 Inputs
   (Name, Quantity, Description, and Price). Name, Quantity, and Price must be required. Price
   must be greater than 0, and Quantity cannot be lower than 0. Add validation alerts for it using
   the 'message' component from antd. "*
2. *"Create a React component for an inline quantity editor using the Ant Design Input component. It
   must use local state while typing and only call the 'onSave' function onBlur or onPressEnter to
   optimize API calls. "*
3. *"Here is my complete React component. Refactor it to make the design more attractive using Ant 
   Design components. Make the status more attractive, because from the backend we only get the 
   status in the form of "out_of_stock, in_stock, low_stock. "*


* **What I changed manually:**
* **API Methods:** The AI initially generated a `PUT` method for updating products. I manually refactored both the frontend fetch request and the backend route to use `PATCH`, as I only needed to perform partial updates (e.g., changing just the quantity).

* **What was difficult:**
  The most challenging part was ensuring the smooth interaction between the AI-generated Ant Design components and my custom logic. For instance, getting the inline quantity editor to properly sync its local state with the global React state and trigger the backend `PATCH` request without causing unnecessary re-renders required careful manual adjustments and debugging.
