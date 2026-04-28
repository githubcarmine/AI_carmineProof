package com.infocamere.pnrr;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

@Component
@Profile("!test")
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);
    private final PnrrDataService pnrrDataService;
    private final NewsService newsService;

    public DataInitializer(PnrrDataService pnrrDataService, NewsService newsService) {
        this.pnrrDataService = pnrrDataService;
        this.newsService = newsService;
    }

    @Override
    public void run(String... args) {
        log.info("Starting initial data loading on startup...");
        
        try {
            log.info("Fetching PNRR data...");
            pnrrDataService.processData();
            log.info("PNRR data fetched successfully.");
        } catch (Exception e) {
            log.error("Failed to fetch initial PNRR data", e);
        }

        try {
            log.info("Fetching initial news...");
            newsService.aggregateNews();
            log.info("News fetched successfully.");
        } catch (Exception e) {
            log.error("Failed to fetch initial news data", e);
        }
    }
}
