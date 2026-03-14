# Task Management API

A Task Management API built with NestJS, using PostgreSQL as the database and Swagger for API documentation.

## Tech Stack

- **Framework:** [NestJS](https://nestjs.com/)
- **Database:** [PostgreSQL](https://www.postgresql.org/)
- **API Documentation:** [Swagger](https://swagger.io/)

## Getting Started

### Prerequisites
Make sure you have Node.js and PostgreSQL installed on your machine.

### Installation & Setup Steps

1. **Environment Variables**
   Set up your environment variables by copying the example file:
   ```bash
   cp .env.example .env
   ```
   *Note: Update the `.env` file with your database credentials and other necessary configurations.*

2. **Install Dependencies**
   Run the following command to install all required packages:
   ```bash
   npm install
   ```

3. **Create Logs Directory**
   Create a `logs` folder in the root directory of the project to store application logs:
   ```bash
   mkdir logs
   ```

4. **Run Database Seeders**
   Execute the following commands to populate the database with initial required data:
   ```bash
   npm run seed create:permission && npm run seed create:role && npm run seed create:role-permission && npm run seed create:admin && npm run seed create:task-status
   ```
   *(Or run them one by one if preferred)*

## API Documentation

Once the application is running, you can access the API documentation via:

- **Swagger UI:** `{{base_url}}/swagger` (e.g., `http://localhost:3000/swagger`)
- **Postman:** Import the `Task Management.postman_collection.json` file into your Postman workspace.
