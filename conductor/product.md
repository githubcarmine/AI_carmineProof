# Initial Concept

I want to create a web site with frontend (react) and backend (java) with a database, to be run locally or with docker + docker swarm, that retrieve the public PNRR spending for the italy government you find here https://www.italiadomani.gov.it/content/sogei-ng/it/it/catalogo-open-data.html?orderby=%40jcr%3Acontent%2FobservationDateInEvidence&sort=desc, load the data in the database and show it with various graphs and filters. It also needs to retrieve the news for the italian governments from public api (search multiple sources) and show the news. Evaluate any features that might be interesting or cool.

# Product Guide: PNRR Spending & Government News Tracker

## 1. Vision & Overview
The PNRR Spending & Government News Tracker is a comprehensive web-based platform designed to provide transparency and accessibility to Italy's PNRR (Piano Nazionale di Ripresa e Resilienza) spending. By aggregating data from the official 'Italia Domani' portal and integrating real-time government news, the platform empowers users to monitor the allocation and impact of PNRR funds across various sectors.

## 2. Target Users
- **General Public & Citizens:** To understand how PNRR funds are being spent in their region and areas of interest.
- **Journalists & Researchers:** To gain data-driven insights and track government performance.
- **Policy Makers:** To monitor project progress and identify areas requiring attention.

## 3. Core Features

### 3.1 PNRR Data Management
- **Automated Data Retrieval:** Periodically fetch the latest PNRR open data from the official portal.
- **Data Ingestion & Transformation:** Clean, normalize, and store the retrieved data into a relational database.
- **Advanced Filtering:** Filter projects by region, sector, project status, and funding amount.
- **Interactive Visualizations:** Use charts and graphs (e.g., bar charts, pie charts, maps) to visualize spending trends and distributions.

### 3.2 Government News Integration
- **Multi-Source News Aggregation:** Retrieve news related to the Italian government and PNRR from various public APIs (e.g., GNEWS, NewsAPI, or official government RSS feeds).
- **News Dashboard:** A dedicated section to browse and read the latest government news.
- **Search & Filter:** Search news by keywords and filter by source or date.

### 3.3 Dashboard & Analytics
- **Key Performance Indicators (KPIs):** Quick stats on total spending, number of active projects, and top-funded sectors.
- **Project Detail View:** Deep dive into specific project details, including funding history and progress updates.

## 4. Proposed "Cool" Features
- **Data Export:** Allow users to download filtered data in CSV or JSON formats for further analysis.
- **Subscription & Alerts:** Notify users via email or browser notifications when new PNRR data or significant news is published.
- **Social Sharing:** Enable users to share specific project data or news articles directly on social media.
- **Geographic Heatmap:** A visual map of Italy showing spending distribution at the regional or provincial level.

## 5. Deployment & Scalability
- **Local Development:** Support for running the entire stack locally for development and testing.
- **Containerization (Docker):** Fully containerized applications (frontend, backend, database) for consistent environments.
- **Orchestration (Docker Swarm):** Deployment configurations for Docker Swarm to ensure high availability and scalability.
