# Personal Finance Dashboard

This is a modern web application built with React, TypeScript, and Spring Boot, using Vite for a fast and reliable development experience.

## Project Structure

- **`/`**: The root directory contains the Maven project.
- **`/frontend`**: The root directory for the React frontend application.
- **`/src/main/java`**: The Spring Boot backend source code.
- **`/src/main/resources/static`**: This directory will **automatically** be populated with the built frontend assets. You do not need to modify it.

---

## How to Run This Application

There are two main ways to run this application:

### 1. Development Mode (Recommended for Coding)

This mode is best for active development. It runs the frontend and backend servers separately, giving you hot-reloading for instant UI updates.

**A. Run the Backend (Spring Boot):**

Open a terminal in the project's root directory and run the application using the Spring Boot Maven plugin:

```bash
mvn spring-boot:run
```
The Java backend will start on `http://localhost:8080`.

**B. Run the Frontend (Vite):**

Open a **second terminal**, navigate into the `frontend` directory, install dependencies, and start the development server:

```bash
cd frontend
npm install
npm run dev
```
The React frontend will start on `http://localhost:5173`. Open this URL in your browser. The Vite server is configured to automatically proxy API requests to your Java backend, so everything will work together seamlessly.

---

### 2. Production Mode (For a Single, Self-Contained App)

This mode builds the entire application into a single, deployable `.jar` file.

**A. Build the Project:**

Open a terminal in the project's root directory. The `frontend-maven-plugin` is configured to do everything automatically.

```bash
mvn clean install
```
This command will:
1.  Install Node.js and npm locally.
2.  Run `npm install` in the `/frontend` directory.
3.  Run `npm run build` to create an optimized version of the frontend.
4.  Copy the built frontend files into `/src/main/resources/static`.
5.  Compile the Java code and package everything into a single `.jar` file in the `/target` directory.

**B. Run the Application:**

After the build is successful, run the packaged application:

```bash
java -jar target/personal-finance-dashboard-frontend-1.0.0.jar
```

**C. Access the application:**

Open your web browser and navigate to the Spring Boot server's address:
[http://localhost:8080](http://localhost:8080)
