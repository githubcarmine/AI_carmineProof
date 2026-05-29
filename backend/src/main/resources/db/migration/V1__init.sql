CREATE TABLE pnrr_projects (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cup VARCHAR(255),
    title VARCHAR(255),
    description VARCHAR(255),
    sector VARCHAR(255),
    region VARCHAR(255),
    total_funding NUMERIC(38, 2),
    start_date DATE,
    status VARCHAR(255)
);

CREATE TABLE news_articles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    summary VARCHAR(255),
    url VARCHAR(255),
    published_at TIMESTAMP,
    source VARCHAR(255)
);
