package com.infocamere.pnrr;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Component
public class PnrrScheduledJob {

    private static final Logger log = LoggerFactory.getLogger(PnrrScheduledJob.class);
    private final PnrrDataService pnrrDataService;

    public PnrrScheduledJob(PnrrDataService pnrrDataService) {
        this.pnrrDataService = pnrrDataService;
    }

    // Run every day at 2 AM
    @Scheduled(cron = "0 0 2 * * ?")
    public void fetchPnrrDataScheduled() {
        log.info("Starting scheduled PNRR data ingestion job.");
        try {
            pnrrDataService.processData();
            log.info("Finished scheduled PNRR data ingestion job successfully.");
        } catch (Exception e) {
            log.error("Error occurred during scheduled PNRR data ingestion", e);
        }
    }
}
