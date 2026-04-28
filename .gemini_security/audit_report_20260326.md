# Security and Privacy Audit Report - 2026-03-26

Following a comprehensive SAST audit of the backend and frontend source code, I have identified several key vulnerabilities. The audit focused on identifying injection-style vulnerabilities, information leaks, and insecure configurations.

## Summary of Findings

| Vulnerability | Type | Severity | Location |
| :--- | :--- | :--- | :--- |
| **XML External Entity (XXE) Injection** | Security | High | `backend/src/main/java/com/infocamere/pnrr/NewsService.java:41` |
| **Information Leakage** | Security | Medium | `backend/src/main/java/com/infocamere/pnrr/GlobalExceptionHandler.java:15` |
| **Permissive CORS Configuration** | Security | Medium | `backend/src/main/java/com/infocamere/pnrr/PnrrController.java:12` & `NewsController.java:12` |
| **Hardcoded Database Credentials** | Security | Low | `backend/src/main/resources/application.properties:4` |

---

## Detailed Findings

### 1. XML External Entity (XXE) Injection
*   **Vulnerability:** XML External Entity (XXE) Injection
*   **Severity:** High
*   **Location:** `backend/src/main/java/com/infocamere/pnrr/NewsService.java` (Lines 41-43)
*   **Line Content:** `DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();`
*   **Description:** The application parses XML data from an external RSS feed using `DocumentBuilderFactory` without disabling external entities. If the external source is compromised or the data is intercepted, an attacker could use malicious XML to read local files on the server or perform Server-Side Request Forgery (SSRF).
*   **Recommendation:** Explicitly disable DTDs and external entities in the `DocumentBuilderFactory` configuration.
    ```java
    DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
    factory.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
    factory.setFeature("http://xml.org/sax/features/external-general-entities", false);
    factory.setFeature("http://xml.org/sax/features/external-parameter-entities", false);
    ```

### 2. Information Leakage
*   **Vulnerability:** Information Leakage
*   **Severity:** Medium
*   **Location:** `backend/src/main/java/com/infocamere/pnrr/GlobalExceptionHandler.java` (Line 15)
*   **Line Content:** `.body("Invalid sorting parameter: " + ex.getMessage());`
*   **Description:** The global exception handler returns the raw message from a `PropertyReferenceException` to the client. This message often contains internal data model details, such as entity field names and class names (e.g., `No property 'password' found for type 'PnrrProject'!`), which can assist an attacker in mapping the database schema.
*   **Recommendation:** Provide a generic, user-friendly error message and log the specific exception details on the server for debugging purposes.

### 3. Permissive CORS Configuration
*   **Vulnerability:** Permissive CORS Configuration
*   **Severity:** Medium
*   **Location:** `backend/src/main/java/com/infocamere/pnrr/PnrrController.java` (Line 12) & `backend/src/main/java/com/infocamere/pnrr/NewsController.java` (Line 12)
*   **Line Content:** `@CrossOrigin(origins = "*")`
*   **Description:** The controllers are configured to allow cross-origin requests from any source (`*`). This can lead to unauthorized data access and potentially CSRF if the application handles sensitive state-changing operations in the future.
*   **Recommendation:** Restrict the allowed origins to the specific domain where the frontend application is hosted.

### 4. Hardcoded Database Credentials
*   **Vulnerability:** Hardcoded Database Credentials
*   **Severity:** Low
*   **Location:** `backend/src/main/resources/application.properties` (Line 4)
*   **Line Content:** `spring.datasource.password=pnrr`
*   **Description:** The database password is hardcoded directly in the configuration file. While common for local development, this is an insecure practice for production environments.
*   **Recommendation:** Use environment variables (e.g., `SPRING_DATASOURCE_PASSWORD`) or a secure configuration management service to provide database credentials at runtime.
