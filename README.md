# PNRR Spending & News Tracker

A modern, high-end dashboard and monitoring platform for Italy's National Recovery and Resilience Plan (PNRR). This application provides a comprehensive view of government spending, project statuses, and related news, wrapped in a sophisticated "Sovereign Fiscal" design system.

## 🌟 Features

*   **Real-time Dashboard**: Key Performance Indicators (KPIs) tracking total monitored projects, investments, and regional coverage.
*   **Projects Explorer**: Advanced filtering and search for PNRR projects, complete with detailed status and funding metrics.
*   **Performance Analysis**: Interactive charts (powered by Recharts) visualizing spending distribution across strategic sectors and geographic regions.
*   **Government News Aggregator**: Live feed of the latest PNRR-related news and updates.
*   **Document Archive**: Centralized repository for official decrees, manuals, and templates.
*   **Multilingual Support**: Seamless switching between Italian (IT) and English (EN) using `i18next`.
*   **High-End UI**: Built with React, Tailwind CSS v4, and Lucide icons for a premium, responsive user experience.

## 🏗 Architecture & Tech Stack

### Frontend
*   **Framework**: React 19 + TypeScript
*   **Build Tool**: Vite
*   **Styling**: Tailwind CSS v4 (via `@tailwindcss/vite`)
*   **State & Data Fetching**: TanStack Query (React Query)
*   **Routing**: React state-based tab routing (extensible to React Router)
*   **Visualizations**: Recharts
*   **Internationalization**: `react-i18next`

### Backend
*   **Framework**: Spring Boot 3 (Java 17+)
*   **Data Access**: Spring Data JPA
*   **Database**: PostgreSQL
*   **Migrations**: Flyway
*   **API Client**: Spring WebFlux `WebClient` (non-blocking)
*   **API Documentation**: SpringDoc OpenAPI (Swagger UI)
*   **Testing**: JUnit 5, Mockito, MockWebServer, H2 (In-Memory Database)

### Infrastructure
*   **Containerization**: Docker & Docker Compose
*   **Reverse Proxy**: Nginx (Frontend container routes `/api` to Backend)
*   **CI/CD**: GitLab CI

## 🚀 Getting Started (Local Development)

### Prerequisites
*   [Docker](https://docs.docker.com/get-docker/)
*   [Docker Compose](https://docs.docker.com/compose/install/)

### Running the Application

The easiest way to run the entire stack locally is using Docker Compose.

1.  Clone the repository.
2.  From the project root, run:
    ```bash
    docker-compose up -d --build
    ```
3.  Access the application:
    *   **Frontend UI**: `http://localhost:80`
    *   **Backend API Documentation (Swagger)**: `http://localhost:8080/swagger-ui.html`
    *   **Backend API OpenAPI Spec**: `http://localhost:8080/v3/api-docs`

To stop the application:
```bash
docker-compose down
```

## 🔌 API Integrations

The backend service automatically ingests data from public sources using scheduled cron jobs (`@Scheduled`):

1.  **PNRR Projects**: Fetches JSON datasets from the official `teamdigitale/padigitale2026-opendata` GitHub repository.
2.  **Government News**: Queries the `it.wikipedia.org` API for articles related to "PNRR".

*Note: The application handles external API failures gracefully, logging errors and returning safe fallbacks to prevent UI crashes.*

## 🧪 Testing

The project follows Test-Driven Development (TDD) principles.

**Backend Tests** (Integration tests with H2 and MockWebServer):
```bash
cd backend
mvn test
```

**Frontend Tests** (Component testing with Vitest and React Testing Library):
```bash
cd frontend
npm test
```

## 📚 API Documentation

Once the backend is running, you can explore and test the REST API endpoints using Swagger UI:
*   `GET /api/pnrr/projects` (Paginated list of projects)
*   `GET /api/pnrr/news` (Paginated list of aggregated news)

Navigate to `http://localhost:8080/swagger-ui.html` for the interactive documentation.