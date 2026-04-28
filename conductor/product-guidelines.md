# Product Guidelines: PNRR Spending & Government News Tracker

## 1. Professional Tone & Communication
- **Objective & Transparent:** All content must be presented objectively, focusing on data-driven facts. Avoid biased language or interpretations of government policy.
- **Language:** The primary interface language should be Italian, given the target data and users. Technical documentation and internal comments will be in English.
- **Clarity:** Use plain language to explain complex financial or technical terms.

## 2. Design & User Experience (UX)
- **Visual Identity:** Utilize a professional color palette inspired by the official Italian Republic colors (Blue, White, and subtle Green/Red accents).
- **Accessibility (A11y):** All UI components must adhere to WCAG 2.1 Level AA standards to ensure accessibility for all citizens.
- **Mobile-First Responsive Design:** The platform must be fully functional on mobile devices, as many users will access news and data on the go.
- **Data Visualization Clarity:** Use high-contrast colors for charts. Ensure all graphs have clear labels, legends, and descriptions.

## 3. Technology & Architecture Guidelines
- **Component-Based UI:** Build the React frontend using modular, reusable components to ensure consistency and maintainability.
- **RESTful API Standards:** Java-based backend services must follow RESTful principles, providing clear and well-documented API endpoints.
- **Database Integrity:** Use strong typing and foreign key constraints in the relational database to ensure data accuracy and reliability.
- **Container-First Development:** Every service (frontend, backend, database) must be containerized from the start to ensure seamless deployment across environments.

## 4. Documentation Standards
- **Standardized READMEs:** Every major component (frontend, backend) must have its own README.md explaining setup, configuration, and testing.
- **API Documentation:** Use Swagger/OpenAPI to automatically generate and maintain API documentation for the backend services.
- **Inline Documentation:** Write clear, concise comments in the code explaining the "why" behind complex logic.
