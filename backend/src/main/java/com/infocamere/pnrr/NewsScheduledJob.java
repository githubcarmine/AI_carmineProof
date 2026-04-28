package com.infocamere.pnrr;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Component
public class NewsScheduledJob {

    private static final Logger log = LoggerFactory.getLogger(NewsScheduledJob.class);
    private final NewsService newsService;

    public NewsScheduledJob(NewsService newsService) {
        this.newsService = newsService;
    }

    // Run every 6 hours
    @Scheduled(cron = "0 0 */6 * * ?")
    public void fetchNewsScheduled() {
        log.info("Starting scheduled News aggregation job.");
        try {
            newsService.aggregateNews();
            log.info("Finished scheduled News aggregation job successfully.");
        } catch (Exception e) {
            log.error("Error occurred during scheduled News aggregation", e);
        }
    }
}
