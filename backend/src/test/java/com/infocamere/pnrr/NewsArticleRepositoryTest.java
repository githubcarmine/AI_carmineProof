package com.infocamere.pnrr;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.ActiveProfiles;

import java.time.LocalDateTime;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@ActiveProfiles("test")
@TestPropertySource(locations="classpath:application-test.properties")
class NewsArticleRepositoryTest {

    @Autowired
    private NewsArticleRepository repository;

    @Test
    void shouldSaveAndRetrieveNewsArticle() {
        NewsArticle article = new NewsArticle();
        article.setTitle("New PNRR funds allocated");
        article.setSummary("The government has allocated new funds for digital infrastructure.");
        article.setUrl("https://example.com/news/123");
        article.setPublishedAt(LocalDateTime.now());
        article.setSource("Government Press");

        NewsArticle savedArticle = repository.save(article);
        assertThat(savedArticle.getId()).isNotNull();

        NewsArticle retrievedArticle = repository.findById(savedArticle.getId()).orElse(null);
        assertThat(retrievedArticle).isNotNull();
        assertThat(retrievedArticle.getTitle()).isEqualTo("New PNRR funds allocated");
        assertThat(retrievedArticle.getSource()).isEqualTo("Government Press");
    }
}
