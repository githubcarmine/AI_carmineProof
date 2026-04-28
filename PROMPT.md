# PNRR Spending & News Tracker - Generation Prompts

This file contains a sequence of prompts that represent the core requests from the project's inception. These prompts are designed to guide an AI agent through the full development lifecycle of the PNRR Spending & News Tracker.

## 1. Project Initialization & Context
> "Initialize a new project called **PNRR Spending & Government News Tracker** using the Conductor methodology.
>
> **Product Vision:** Create a full-stack web application to provide transparency into Italy's PNRR (Piano Nazionale di Ripresa e Resilienza) spending by aggregating official open data and real-time government news.
>
> **Core Requirements:**
> - **Backend:** Java 17+ with Spring Boot 3, Spring Data JPA, and Spring WebFlux (WebClient).
> - **Frontend:** React 18+ with TypeScript, Tailwind CSS, and TanStack Query.
> - **Database:** PostgreSQL with Flyway for versioned migrations.
> - **Infrastructure:** Docker and Docker Compose for orchestration (ready for Docker Swarm).
> - **Features:** Automated data ingestion from 'Italia Domani' (CSV/JSON), news aggregation from public APIs, and an interactive dashboard with data visualizations (Recharts)."

## 2. Track Definition: Core Services
> "Implement the initial track: **'Implement Core PNRR Spending Tracking and News Aggregator Service'**.
>
> **Phase 1: Infrastructure & Scaffolding**
> - Bootstrap the Spring Boot and React projects.
> - Configure a `docker-compose.yml` for local development including a healthy PostgreSQL service.
> - Ensure a TDD workflow is established for both stacks.
>
> **Phase 2: Data Modeling & Persistence**
> - Create JPA entities for `PnrrProject` and `NewsArticle`.
> - Write Flyway migration scripts (`V1__init.sql`) to define the schema.
> - Establish Spring Data JPA repositories with integration tests using H2 (PostgreSQL mode)."

## 3. Implementation: Ingestion & API
> "Continue the implementation by focusing on data fetching and the REST layer.
>
> **Phase 3 & 4: Ingestion Services**
> - Build robust `WebClient` clients to fetch data from external APIs.
> - Implement services to parse JSON responses and transform them into domain entities.
> - Add deduplication logic for news articles based on URLs.
> - Configure `@Scheduled` jobs for periodic data refreshes (e.g., news every 6 hours).
> - **Constraint:** Ensure graceful error handling (e.g., 403/500 fallbacks) to prevent job crashes.
>
> **Phase 5: Core REST API**
> - Expose paginated REST endpoints for PNRR projects and aggregated news.
> - Configure SpringDoc OpenAPI (Swagger UI) for interactive documentation.
> - Implement a `GlobalExceptionHandler` to handle invalid sorting or pagination parameters gracefully."

## 4. Implementation: Frontend UI & Visualization
> "Finalize the track by building the user interface.
>
> **Phase 6: Frontend Dashboard**
> - Implement a `PnrrDashboard` component featuring summary KPIs (Total Projects, Funding, Regions).
> - Integrate `Recharts` to visualize spending distribution by Sector (Pie Chart) and Region (Bar Chart).
> - Build a `NewsDashboard` using a responsive grid of cards for article summaries and external links.
> - Configure an Nginx reverse proxy in the frontend Dockerfile to forward `/api` requests to the backend container."
