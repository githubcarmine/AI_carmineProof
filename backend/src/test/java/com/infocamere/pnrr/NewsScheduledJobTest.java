package com.infocamere.pnrr;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.times;

@ExtendWith(MockitoExtension.class)
class NewsScheduledJobTest {

    @Mock
    private NewsService newsService;

    @InjectMocks
    private NewsScheduledJob newsScheduledJob;

    @Test
    void shouldTriggerNewsAggregation() {
        newsScheduledJob.fetchNewsScheduled();
        verify(newsService, times(1)).aggregateNews();
    }
}
