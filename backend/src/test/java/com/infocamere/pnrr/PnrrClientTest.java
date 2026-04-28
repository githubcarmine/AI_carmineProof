package com.infocamere.pnrr;

import okhttp3.mockwebserver.MockResponse;
import okhttp3.mockwebserver.MockWebServer;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.TestPropertySource;

import org.springframework.web.reactive.function.client.WebClient;
import java.io.IOException;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@ActiveProfiles("test")
@TestPropertySource(locations="classpath:application-test.properties")
class PnrrClientTest {

    private MockWebServer mockWebServer;
    private PnrrClient pnrrClient;

    @BeforeEach
    void setUp() throws IOException {
        mockWebServer = new MockWebServer();
        mockWebServer.start();
        String baseUrl = mockWebServer.url("/").toString();
        pnrrClient = new PnrrClient(WebClient.builder(), baseUrl);
    }

    @AfterEach
    void tearDown() throws IOException {
        mockWebServer.shutdown();
    }

    @Test
    void shouldFetchPnrrData() {
        String mockJsonResponse = "[{\"codice_cup\": \"CUP123\", \"avviso\": \"Test Project\"}]";
        mockWebServer.enqueue(new MockResponse()
                .setBody(mockJsonResponse)
                .addHeader("Content-Type", "application/json"));

        String result = pnrrClient.fetchData();
        assertThat(result).contains("CUP123").contains("Test Project");
    }

    @Test
    void shouldHandleApiErrorsGracefully() {
        mockWebServer.enqueue(new MockResponse()
                .setResponseCode(403)
                .setBody("Forbidden"));

        org.junit.jupiter.api.Assertions.assertThrows(RuntimeException.class, () -> {
            pnrrClient.fetchData();
        });
    }
}
