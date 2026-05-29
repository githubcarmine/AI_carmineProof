# PNRR Spending & News Tracker - Contesto per l'Agente

Questo file fornisce un contesto critico e regole operative rigorose per gli agenti IA che lavorano all'interno di questo repository. **Non ignorare queste regole.**

## 🏗 Architettura e Principi Fondamentali

Questo progetto è un'applicazione web full-stack progettata per monitorare il Piano Nazionale di Ripresa e Resilienza (PNRR) italiano. Aderisce a rigorosi standard moderni sia per il backend che per il frontend.

### 1. Il Design System "Sovereign Fiscal" (Frontend)
Il frontend utilizza un design system personalizzato ("Sovereign Fiscal") tradotto da Stitch.
*   **NON utilizzare le strutture standard di Tailwind v3.** Utilizziamo **Tailwind v4** (`@tailwindcss/vite`). Tutti i colori personalizzati, i font e le configurazioni del tema sono dichiarati in `frontend/src/index.css` usando la direttiva `@theme` (es., `--color-surface-dim: #041329;`).
*   **NON creare o modificare MAI `tailwind.config.js` o `postcss.config.js`.** Sono obsoleti in questa configurazione v4.
*   **Tipografia:** L'interfaccia utente utilizza rigorosamente `Manrope` per i titoli e `Inter` per il testo del corpo.
*   **Icone:** Usa sempre `lucide-react`.

### 2. Dati Live invece di Mock (Backend & Frontend)
*   **ASSOLUTAMENTE NESSUN DATO MOCK NEI COMPONENTI DI PRODUZIONE.** Tutti i dati devono essere recuperati dinamicamente dal backend Spring Boot (`/api/...`).
*   Il backend deve recuperare dati da fonti esterne reali (es. contenuto grezzo di GitHub per OpenData, API di Wikipedia per le notizie).
*   Implementa sempre blocchi `try-catch` robusti e ritorni di fallback (es. array vuoti) nei client dati (`PnrrClient`, `NewsClient`) per evitare che l'applicazione vada in crash se un'API esterna si spegne.

### 3. Strategia di Testing (TDD)
*   **Frontend (`vitest`):** Usa React Testing Library. Quando testi componenti che usano `useQuery`, avvolgili in un `QueryClientProvider` o mocka la risposta dei dati in modo sicuro.
*   **Backend (`JUnit 5`, `MockWebServer`, `H2`):** I test devono essere *Test di Integrazione*. Usa `@SpringBootTest` e un database H2 integrato (in modalità PostgreSQL).
*   **Schema del Database:** Flyway (`V1__init.sql`) è l'*unica fonte di verità* per lo schema del database. In `application-test.properties`, assicurati che ci sia `spring.jpa.hibernate.ddl-auto=none` in modo che Hibernate non interferisca con Flyway.

### 4. Internazionalizzazione (i18n)
*   Il frontend supporta Italiano (IT) e Inglese (EN) tramite `react-i18next`.
*   Se aggiungi nuovo testo all'interfaccia utente, **DEVI** estrarlo in chiavi di traduzione e aggiornare sia `frontend/src/i18n/locales/it.json` che `frontend/src/i18n/locales/en.json`.
*   Non inserire mai stringhe in italiano o inglese direttamente ("hardcoded") nei componenti TSX a meno che non sia un fallback temporaneo.

### 5. Struttura del Backend e Convenzioni
*   **Nome del Package:** Il backend Java utilizza rigorosamente il package `com.infocamere.pnrr`. Non utilizzare package segnaposto come `com.example...`.
*   **Posizione dei File:** Tutti i file sorgente Java (Controller, Repository, Service, Model) DEVONO essere posizionati nel percorso della directory corretto: `backend/src/main/java/com/infocamere/pnrr/`. Non posizionare o lasciare mai file Java nella root del repository.
*   **Applicare le Modifiche:** Dopo aver apportato qualsiasi modifica al codice Java del backend, devi utilizzare gli script batch forniti (`deploy_to_tomcat.bat` o `start_all.bat`) per ricompilare tramite Maven e fare il deploy del nuovo WAR su Tomcat.

---

## 🛠️ Strumenti e Mandati Operativi

### Modalità Contesto (CRITICO)
*   **NON eseguire MAI comandi a lunga esecuzione o comandi che producono un output massiccio direttamente nella shell usando `run_shell_command`.**
*   Comandi come `mvn test`, `npm test`, `npm run build`, `curl` o `grep` su grandi directory **DEVONO** essere eseguiti utilizzando `mcp__context-mode__ctx_execute` (o `ctx_batch_execute`).
*   Se l'hook della shell ti avverte che un comando è stato reindirizzato alla sandbox, **NON tentare di aggirarlo** usando `bash -c`. Usa invece lo strumento `ctx_execute` come indicato dall'hook.

### Modifiche ai File
*   Preferisci lo strumento `replace` per modifiche chirurgiche ai file esistenti. Fornisci abbastanza contesto univoco (es. le righe circostanti) per assicurarti che la sostituzione miri all'esatta posizione corretta.
*   Usa `write_file` solo per creare nuovi file o sovrascrivere completamente file piccoli e ben compresi.

### Allineamento del Workflow
*   Segui la metodologia Conductor. Verifica le modifiche eseguendo le rispettive suite di test (`cd frontend && npm test -- --run` e `cd backend && mvn test`).
*   Assicurati sempre che la build di Docker abbia successo (`docker-compose build`) prima di finalizzare una feature. La configurazione del reverse proxy Nginx (`frontend/nginx.conf`) è critica per il routing delle API.