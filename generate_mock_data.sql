USE demo_db;

-- Svuotiamo le tabelle per evitare duplicati se lo lanci piu' volte
TRUNCATE TABLE pnrr_projects;
TRUNCATE TABLE news_articles;

-- Aggiungiamo un controllo di sicurezza per pulire la sessione da esecuzioni precedenti fallite
DROP TEMPORARY TABLE IF EXISTS numbers;

-- Creiamo una tabella temporanea numerica da 1 a 100
CREATE TEMPORARY TABLE numbers AS (
    SELECT a.i+b.i*10+1 AS num
    FROM (SELECT 0 AS i UNION SELECT 1 UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9) a
    CROSS JOIN (SELECT 0 AS i UNION SELECT 1 UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9) b
);

-- Inseriamo 100 Progetti PNRR combinando dati in modo pseudo-casuale
INSERT INTO pnrr_projects (id, cup, title, description, sector, region, total_funding, start_date, status)
SELECT
    num,
    CONCAT('CUP', LPAD(num, 10, '0')),
    ELT(MOD(num, 5) + 1, 'Digitalizzazione Scuole Locali', 'Riqualificazione Parco Urbano', 'Ammodernamento Polo Sanitario', 'Sviluppo Nuova Tramvia', 'Ottimizzazione Rete Idrica'),
    CONCAT('Descrizione dettagliata per il progetto di sviluppo numero ', num, ' approvato dal ministero.'),
    ELT(MOD(num, 6) + 1, 'Digitalizzazione', 'Transizione Ecologica', 'Infrastrutture', 'Istruzione e Ricerca', 'Inclusione e Coesione', 'Salute'),
    ELT(MOD(num, 10) + 1, 'Lombardia', 'Lazio', 'Campania', 'Sicilia', 'Veneto', 'Emilia-Romagna', 'Piemonte', 'Puglia', 'Toscana', 'Calabria'),
    ROUND(RAND() * 50000000 + 1000000, 2), -- Importo casuale tra 1 e 50 milioni
    DATE_ADD('2022-01-01', INTERVAL MOD(num, 700) DAY),
    ELT(MOD(num, 4) + 1, 'In corso', 'Approvato', 'Pianificato', 'Completato')
FROM numbers
WHERE num <= 100;

-- Inseriamo 50 Notizie
INSERT INTO news_articles (id, title, summary, url, published_at, source)
SELECT
    num,
    ELT(MOD(num, 5) + 1, 'Nuovi fondi per il Sud', 'Transizione: target raggiunti', 'Bando PA Digitale', 'Infrastrutture: via ai lavori', 'Sanità: nuovo hub'),
    CONCAT('Sommario della notizia ', num, ' con dettagli e aggiornamenti sui bandi del PNRR e le scadenze europee.'),
    CONCAT('https://esempio.it/news/', num),
    DATE_SUB(NOW(), INTERVAL MOD(num, 30) DAY),
    ELT(MOD(num, 3) + 1, 'ANSA', 'Ministero', 'PA Digitale')
FROM numbers
WHERE num <= 50;

-- Pulizia
DROP TEMPORARY TABLE numbers;