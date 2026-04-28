# PNRR Spending & News Tracker - Agent Context

This file provides critical context and strict operational rules for AI agents working within this repository. **Do not ignore these rules.**

## 🏗 Architecture & Core Principles

This project is a full-stack web application designed to monitor Italy's National Recovery and Resilience Plan (PNRR). It adheres to strict modern standards for both the backend and frontend.

### 1. The "Sovereign Fiscal" Design System (Frontend)
The frontend uses a custom design system ("Sovereign Fiscal") translated from Stitch.
*   **DO NOT use standard Tailwind v3 structures.** We use **Tailwind v4** (`@tailwindcss/vite`). All custom colors, fonts, and theme configurations are declared in `frontend/src/index.css` using the `@theme` directive (e.g., `--color-surface-dim: #041329;`).
*   **NEVER create or modify `tailwind.config.js` or `postcss.config.js`.** They are obsolete in this v4 setup.
*   **Typography:** The UI strictly uses `Manrope` for headlines and `Inter` for body text.
*   **Icons:** Always use `lucide-react`.

### 2. Live Data over Mocks (Backend & Frontend)
*   **ABSOLUTELY NO MOCK DATA IN PRODUCTION COMPONENTS.** All data must be fetched dynamically from the Spring Boot backend (`/api/...`).
*   The backend must fetch data from real external sources (e.g., GitHub raw content for OpenData, Wikipedia API for news).
*   Always implement robust `try-catch` blocks and fallback returns (e.g., empty arrays) in data clients (`PnrrClient`, `NewsClient`) to prevent the application from crashing if an external API goes down.

### 3. Testing Strategy (TDD)
*   **Frontend (`vitest`):** Use React Testing Library. When testing components that use `useQuery`, either wrap them in a `QueryClientProvider` or mock the data response securely.
*   **Backend (`JUnit 5`, `MockWebServer`, `H2`):** Tests must be *Integration Tests*. Use `@SpringBootTest` and an embedded H2 database (in PostgreSQL mode).
*   **Database Schema:** Flyway (`V1__init.sql`) is the *single source of truth* for the database schema. In `application-test.properties`, ensure `spring.jpa.hibernate.ddl-auto=none` so Hibernate does not interfere with Flyway.

### 4. Internationalization (i18n)
*   The frontend supports Italian (IT) and English (EN) via `react-i18next`.
*   If you add new text to the UI, you **MUST** extract it into translation keys and update both `frontend/src/i18n/locales/it.json` and `frontend/src/i18n/locales/en.json`.
*   Never hardcode Italian or English strings directly in the TSX components unless it is a temporary fallback.

---

## 🛠️ Tooling & Operational Mandates

### Context Mode (CRITICAL)
*   **NEVER execute long-running commands or commands that produce massive output directly in the shell using `run_shell_command`.**
*   Commands like `mvn test`, `npm test`, `npm run build`, `curl`, or `grep` on large directories **MUST** be run using `mcp__context-mode__ctx_execute` (or `ctx_batch_execute`).
*   If the shell hook warns you that a command has been redirected to the sandbox, **DO NOT attempt to bypass it** using `bash -c`. Instead, use the `ctx_execute` tool as instructed by the hook.

### File Modifications
*   Prefer the `replace` tool for surgical edits to existing files. Provide enough unique context (e.g., surrounding lines) to ensure the replacement targets the exact right location.
*   Use `write_file` only for creating new files or completely overwriting small, well-understood files.

### Workflow Alignment
*   Follow the Conductor methodology. Verify changes by running the respective test suites (`cd frontend && npm test -- --run` and `cd backend && mvn test`).
*   Always ensure the Docker build succeeds (`docker-compose build`) before finalizing a feature. The Nginx reverse proxy configuration (`frontend/nginx.conf`) is critical for API routing.