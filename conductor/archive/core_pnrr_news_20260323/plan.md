# Implementation Plan: Core PNRR Spending & News Aggregator

This plan outlines the steps for building the PNRR Spending Tracking and News Aggregator service, following a TDD-driven workflow.

## Phase 1: Infrastructure & Scaffolding [checkpoint: 7742b74]
Set up the base projects for backend, frontend, and containerization.

- [x] Task: Initialize Spring Boot Backend [2e33ccb]
    - [ ] Write initial health-check and project-structure tests
    - [ ] Bootstrap Spring Boot 3 with Web and Data JPA dependencies
- [x] Task: Initialize React Frontend with Tailwind CSS [b38dfaa]
    - [ ] Set up Vitest and React Testing Library
    - [ ] Bootstrap React 18+ with TypeScript and Tailwind CSS
- [x] Task: Docker Compose Environment [5b19241]
    - [ ] Create Dockerfiles for frontend, backend, and PostgreSQL
    - [ ] Configure `docker-compose.yml` for local development
- [ ] Task: Conductor - User Manual Verification 'Phase 1: Infrastructure & Scaffolding' (Protocol in workflow.md)

## Phase 2: Core Data Models & Persistence [checkpoint: efd7678]
Define the domain entities for projects and news articles.

- [x] Task: Implement PNRR Project Entity & Repository [fe233a2]
    - [ ] Write JPA repository and entity unit tests
    - [ ] Create `PnrrProject` JPA entity and `PnrrProjectRepository`
- [x] Task: Implement News Article Entity & Repository [5a9bc99]
    - [ ] Write JPA repository and entity unit tests
    - [ ] Create `NewsArticle` JPA entity and `NewsArticleRepository`
- [x] Task: Database Schema Migration (Liquibase/Flyway) [1652fc5]
    - [ ] Write tests for database schema validation
    - [ ] Configure database migration tool for automated schema updates
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Core Data Models & Persistence' (Protocol in workflow.md)

## Phase 3: PNRR Data Ingestion Service [checkpoint: 8d47fc2]
Implement the logic to fetch and parse data from the official portal.

- [x] Task: Create PNRR Client with WebClient [9c5d281]
    - [ ] Mock the external Italia Domani API and write unit tests
    - [ ] Implement `PnrrClient` using Spring WebClient to fetch data
- [x] Task: Implement Data Parsing & Transformation [584647b]
    - [ ] Write unit tests for various CSV/JSON data formats
    - [ ] Create `PnrrDataService` to parse raw data into `PnrrProject` entities
- [x] Task: Scheduled Ingestion Job [429ce93]
    - [ ] Write tests for job scheduling and error handling
    - [ ] Implement `@Scheduled` job to trigger PNRR data updates
- [ ] Task: Conductor - User Manual Verification 'Phase 3: PNRR Data Ingestion Service' (Protocol in workflow.md)

## Phase 4: Government News Aggregator Service [checkpoint: 25eb8b0]
Implement the logic to fetch and store news articles from public APIs.

- [x] Task: Create News API Client [c1c37f7]
    - [ ] Mock the News API/GNews endpoints and write unit tests
    - [ ] Implement `NewsClient` to fetch articles based on keywords
- [x] Task: Implement News Aggregation & Deduplication [9bf9a3f]
    - [ ] Write unit tests for news filtering and deduplication logic
    - [ ] Create `NewsService` to aggregate and store articles
- [x] Task: Scheduled News Update Job [96bc83f]
    - [ ] Write tests for job frequency and rate limiting
    - [ ] Implement `@Scheduled` job for periodic news updates
- [ ] Task: Conductor - User Manual Verification 'Phase 4: Government News Aggregator Service' (Protocol in workflow.md)

## Phase 5: Core REST API [checkpoint: aa556c9]
Expose the stored data through a secure and documented API.

- [x] Task: Implement PNRR Data Endpoints [339ab53]
    - [ ] Write controller unit tests for filtering and pagination
    - [ ] Create `PnrrController` with endpoints for spending data
- [x] Task: Implement News Endpoints [a7535cd]
    - [ ] Write controller unit tests for news searching
    - [ ] Create `NewsController` with endpoints for government news
- [x] Task: Configure OpenAPI Documentation [63e982e]
    - [ ] Verify that Swagger UI is accessible and documented
    - [ ] Configure SpringDoc for API specification generation
- [ ] Task: Conductor - User Manual Verification 'Phase 5: Core REST API' (Protocol in workflow.md)

## Phase 6: Frontend Dashboard & Visualization [checkpoint: 6898af9]
Build the user interface for exploring the data.

- [x] Task: Implement PNRR Dashboard Page [1f8a087]
    - [ ] Write tests for summary KPIs and project lists
    - [ ] Create the main dashboard view with filtering options
- [x] Task: Integrate Data Visualizations (Recharts) [8af917c]
    - [ ] Write tests for chart data transformation
    - [ ] Implement interactive bar and pie charts for sector/regional data
- [x] Task: Implement News Dashboard View [efe9174]
    - [ ] Write tests for news list and article links
    - [ ] Create the news feed view with search functionality
- [x] Task: Final End-to-End Verification [efe9174]
    - [ ] Verify local and Docker deployment flows
- [x] Task: Conductor - User Manual Verification 'Phase 6: Frontend Dashboard & Visualization' (Protocol in workflow.md) [6898af9]
