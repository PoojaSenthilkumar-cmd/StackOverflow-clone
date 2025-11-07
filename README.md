# Stack Overflow Clone

This project is a full-stack web application that replicates the core features of Stack Overflow. It consists of a React frontend and a Spring Boot backend, leveraging an Oracle SQL*Plus relational schema.

## Features

- User authentication and management (login, registration, profile update)
- Question feed displaying all questions with relevant details
- Detailed question pages with answers, comments, and accepted answer highlights
- Voting functionality for questions and answers
- Comment submission for posts and answers
- Tag filtering and search capabilities
- Responsive design for both desktop and mobile views

## Technologies Used

- **Frontend**: React, TypeScript
- **Backend**: Spring Boot, Java
- **Database**: Oracle SQL*Plus

## Getting Started

### Prerequisites

- Node.js and npm for the frontend
- Java and Maven for the backend
- Oracle Database for data storage

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the frontend directory and install dependencies:
   ```
   cd frontend
   npm install
   ```

3. Navigate to the backend directory and install dependencies:
   ```
   cd backend
   mvn install
   ```

### Running the Application

- Start the backend server:
  ```
  cd backend
  mvn spring-boot:run
  ```

- Start the frontend application:
  ```
  cd frontend
  npm start
  ```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.