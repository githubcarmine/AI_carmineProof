package com.infocamere.pnrr;

import okhttp3.mockwebserver.MockResponse;
import okhttp3.mockwebserver.MockWebServer;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.TestPropertySource;

import org.springframework.web.reactive.function.client.WebClient;
import java.io.IOException;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@ActiveProfiles("test")
@TestPropertySource(locations="classpath:application-test.properties")
class NewsClientTest {

    private MockWebServer mockWebServer;
    private NewsClient newsClient;

    @BeforeEach
    void setUp() throws IOException {
        mockWebServer = new MockWebServer();
        mockWebServer.start();
        String baseUrl = mockWebServer.url("/").toString();
        newsClient = new NewsClient(WebClient.builder(), baseUrl);
    }

    @AfterEach
    void tearDown() throws IOException {
        mockWebServer.shutdown();
    }

    @Test
    void shouldFetchNews() {
        String mockRssResponse = "<rss version=\"2.0\"><channel><item><title>Government announces new PNRR measures</title><link>http://example.com/1</link><description>Summary</description><pubDate>Tue, 24 Mar 2026 10:00:00 +0100</pubDate></item></channel></rss>";
        mockWebServer.enqueue(new MockResponse()
                .setBody(mockRssResponse)
                .addHeader("Content-Type", "application/xml"));

        String result = newsClient.fetchNews();
        assertThat(result).contains("Government announces new PNRR measures");
    }

    @Test
    void shouldHandleApiErrorsGracefully() {
        mockWebServer.enqueue(new MockResponse()
                .setResponseCode(500)
                .setBody("Internal Server Error"));

        org.junit.jupiter.api.Assertions.assertThrows(RuntimeException.class, () -> {
            newsClient.fetchNews();
        });
    }
}
