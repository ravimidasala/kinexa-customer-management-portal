# Kinexa – Customer Management Portal

Kinexa is a full-stack Customer Management Portal developed using Java, Spring Boot, React, and MySQL.

The application provides a simple interface to manage customer information. It demonstrates how a React frontend communicates with REST APIs built using Spring Boot and how customer data is stored and managed in a MySQL database.

## Features

- Create new customer records
- View all customers
- View individual customer details
- Update existing customer information
- Delete customer records
- Search and manage customer information
- Frontend and backend integration using REST APIs

## Technology Stack

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- Maven
- REST APIs

### Frontend
- React.js
- JavaScript
- Axios
- React Router
- Bootstrap
- CSS

## Project Structure

```text
Kinexa/
│
├── be/                     # Spring Boot backend
│   ├── .gitignore
│   ├── src/
│   └── pom.xml
│
├── ui/                     # React frontend
│   ├── .gitignore
│   ├── public/
│   ├── src/
│   └── package.json
│
├── .gitignore              # Root Git ignore file
└── README.md
```

## Prerequisites

Install the following software before running the project:

- Java JDK
- Node.js and npm
- MySQL Server
- Maven (or use the included Maven Wrapper)
- Eclipse or another Java IDE

## Getting Started

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Kinexa
```

### 2. Configure the Database

1. Start your MySQL server.
2. Create a database for Kinexa.
3. Configure the database URL, username, and password in the backend's `application.properties` file.

**Note:** Do not commit actual database credentials to GitHub.

### 3. Run the Backend

Navigate to the backend directory:

```bash
cd be
```

On Windows, run:

```bash
mvnw.cmd spring-boot:run
```

Alternatively, if Maven is installed:

```bash
mvn spring-boot:run
```

### 4. Run the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd ui
```

Install dependencies:

```bash
npm install
```

Start the React application using the start script configured in `package.json`.

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/customer/createcustomer` | Create a customer |
| GET | `/customer/customers` | Retrieve all customers |
| GET | `/customer/customer/id={id}` | Retrieve a customer by ID |
| PUT | `/customer/updatecustomer/id={id}` | Update customer details |
| DELETE | `/customer/deletecustomer/id={id}` | Delete a customer |

## Learning Objectives

Through this project, I practiced:

- Building REST APIs using Spring Boot
- Connecting Spring Boot with MySQL using Spring Data JPA
- Implementing CRUD operations
- Integrating React with a Spring Boot backend
- Making HTTP requests using Axios
- Managing frontend and backend communication
- Structuring a full-stack application

## Author

Developed as a learning project to strengthen my full-stack Java development skills.