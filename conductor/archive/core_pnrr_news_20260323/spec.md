# Track Specification: Core PNRR Spending & News Aggregator

## 1. Overview
This track implements the core functionality for retrieving, storing, and visualizing PNRR spending data and Italian government news.

## 2. Technical Goals
- **Backend:** Spring Boot (Java 17) with Spring Data JPA and WebClient.
- **Frontend:** React (TypeScript) with Tailwind CSS and Recharts.
- **Database:** PostgreSQL.
- **Data Source:** `italiadomani.gov.it` (PNRR Data) and Public News APIs.

## 3. Core Features

### 3.1 PNRR Data Ingestion
- Scheduled service to fetch CSV/JSON from Italia Domani.
- Parsing logic for project-level spending.
- Persistence to PostgreSQL.

### 3.2 Government News Aggregator
- Integration with GNews/NewsAPI.
- Keyword-based searching (e.g., "governo", "PNRR").
- News dashboard for users.

### 3.3 Dashboard & Visualization
- Summary KPIs (Total Projects, Total Budget).
- Regional distribution map or chart.
- Sector-wise spending breakdown.

## 4. Success Criteria
- [ ] Backend retrieves and stores data correctly.
- [ ] Frontend displays data visually (charts).
- [ ] News are aggregated and searchable.
- [ ] All code passes 80% coverage.
- [ ] Dockerized environment works as expected.
