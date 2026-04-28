package com.infocamere.pnrr;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.TestPropertySource;

import java.time.LocalDateTime;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("test")
@TestPropertySource(locations="classpath:application-test.properties")
class NewsControllerTest {

    @Autowired
    private TestRestTemplate restTemplate;

    @Autowired
    private NewsArticleRepository repository;

    @BeforeEach
    void setUp() {
        repository.deleteAll();
        NewsArticle article = new NewsArticle();
        article.setTitle("Real Government News");
        article.setSource("NewsSite");
        article.setPublishedAt(LocalDateTime.of(2024, 3, 24, 10, 0));
        repository.save(article);
    }

    @Test
    void shouldReturnPaginatedNews() {
        ResponseEntity<String> response = restTemplate.getForEntity("/api/pnrr/news?page=0&size=10", String.class);
        
        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(response.getBody()).contains("Real Government News");
        assertThat(response.getBody()).contains("NewsSite");
    }
}
