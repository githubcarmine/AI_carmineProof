package com.infocamere.pnrr;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.times;

@ExtendWith(MockitoExtension.class)
class PnrrScheduledJobTest {

    @Mock
    private PnrrDataService pnrrDataService;

    @InjectMocks
    private PnrrScheduledJob pnrrScheduledJob;

    @Test
    void shouldTriggerDataIngestion() {
        pnrrScheduledJob.fetchPnrrDataScheduled();
        verify(pnrrDataService, times(1)).processData();
    }
}
