# InsightFlow

An AI-powered analytics dashboard that analyzes customer reviews and generates insights using Spring AI with Groq LLM.

## Tech Stack

- **Backend:** Java 17, Spring Boot, Spring AI, Spring Data JPA, H2 Database
- **Frontend:** React, Vite
- **AI:** Groq API (Llama 3.1 8B)

## Features

- Submit and store customer reviews
- AI-powered sentiment analysis and insight extraction
- Interactive analytics dashboard
- In-memory H2 database (no setup required)

## Prerequisites

- Java 17+
- Node.js 18+
- A [Groq API key](https://console.groq.com/)

## Setup

### 1. Configure API Key

Set your Groq API key as an environment variable:

```bash
# Windows
set GROQ_API_KEY=your-groq-api-key-here

# Linux/macOS
export GROQ_API_KEY=your-groq-api-key-here
```

Or update `src/main/resources/application.properties` directly (do not commit real keys).

### 2. Run the Backend

```bash
./mvnw spring-boot:run
```

The backend starts on `http://localhost:8080`.  
H2 Console available at `http://localhost:8080/h2-console`.

### 3. Run the Frontend

```bash
cd insightflow-ui
npm install
npm run dev
```

The frontend starts on `http://localhost:5173`.

## Project Structure

```
InsightFlow/
├── src/
│   └── main/
│       ├── java/com/example/insightflow/
│       │   ├── InsightflowApplication.java
│       │   ├── AnalysisService.java
│       │   ├── DashboardController.java
│       │   ├── Review.java
│       │   └── ReviewRepository.java
│       └── resources/
│           └── application.properties
├── insightflow-ui/        # React frontend
└── pom.xml
```
