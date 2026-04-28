# Track Specification: UI Revamp & Multilanguage Support

## 1. Overview
This track focuses on overhauling the user interface based on the latest Stitch-generated screens and implementing internationalization (i18n) for Italian and English.

## 2. Technical Goals
- **Frontend Framework:** React 19.
- **Styling:** Tailwind CSS (modern, high-fidelity design).
- **Internationalization:** `i18next` and `react-i18next`.
- **Icons:** `lucide-react`.
- **State Management:** `useState` for language selection.

## 3. Core Features

### 3.1 Multilanguage (IT/EN)
- Centralized translation files for Italian and English.
- Language switcher in the main header/sidebar.
- Integration of `i18next` across all UI components.

### 3.2 UI Overhaul (Stitch Revamp)
- **Dashboard Overview:** New high-fidelity cards, charts, and project lists.
- **Projects Explorer:** Advanced filtering and detailed project cards.
- **Archivio Documentale:** New section for managing institutional documents.
- **Analisi delle Performance:** Strategic fiscal analysis with detailed trends and maps.

### 3.3 New Navigation
- Sidebar updated with links to the new sections (Dashboard, Explorer, Archivio, Analisi).

## 4. Success Criteria
- [ ] UI perfectly matches the "Sovereign Fiscal" design system.
- [ ] Users can seamlessly switch between Italian and English.
- [ ] All four main sections (Dashboard, Explorer, Archivio, Analisi) are fully functional.
- [ ] All automated tests pass with the new i18n infrastructure.
