# PNRR Web App

Applicazione web per la gestione e l'analisi dei progetti PNRR.

## Requisiti
- **Java**: 17+
- **Database**: MySQL 8+
- **Application Server**: Apache Tomcat 10.1+
- **Node.js**: 18+ (per il frontend)

## 1. Configurazione del Database (MySQL)
Assicurati di avere il tuo engine MySQL acceso, collegati ad esso e crea lo schema per accogliere i dati:
```sql
CREATE DATABASE demo_db;
```

Aggiorna le configurazioni in `backend/src/main/resources/application.properties` del tuo Spring Boot per usare le nuove credenziali e il dialetto corretto:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/demo_db?serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=admin
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
spring.jpa.hibernate.ddl-auto=validate
```
*N.B. Le tabelle verranno create automaticamente all'avvio dal framework di migrazione nativo.*

## 2. Compilazione del Backend
Assicurati che il tuo `pom.xml` principale dichiari la pacchettizzazione di tipo WAR (`<packaging>war</packaging>`) in cima al file. Successivamente esegui la build di Maven:
```bash
cd backend
mvn clean package -DskipTests
```

## 3. Deploy su Tomcat
Prendi l'artefatto pre-compilato e copialo nella directory webapps del tuo Tomcat locale:
1. Spostati nella cartella di target del backend: `cd backend/target`
2. Rinomina il file generato (`.war`) in `ROOT.war` (Questo assicura che il server Tomcat serva le API sulla root "/" e non come directory secondaria ad es: "/mioprogetto").
3. Copia `ROOT.war` dentro la cartella `D:\apache-tomcat-10.1.47\webapps\`.

Avvia ora il server Tomcat:
```bash
cd D:\apache-tomcat-10.1.47\bin
startup.bat
```
*(La console si avvierà e Spring Boot eseguirà gli script per auto-generare le tue tabelle su MySQL)*

## 4. Esecuzione del Frontend
Infine, fai partire il tuo portale React in modo che interroghi il Backend appena esposto da Tomcat:
```bash
cd frontend
npm install
npm run dev
```