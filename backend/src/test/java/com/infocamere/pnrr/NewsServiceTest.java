package com.infocamere.pnrr;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Captor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class NewsServiceTest {

    @Mock
    private NewsClient newsClient;

    @Mock
    private NewsArticleRepository newsArticleRepository;

    private NewsService newsService;

    @Captor
    private ArgumentCaptor<List<NewsArticle>> articlesCaptor;

    @BeforeEach
    void setUp() {
        newsService = new NewsService(newsClient, newsArticleRepository);
    }

    @Test
    void shouldParseAndSaveUniqueArticlesFromRss() {
        String mockRssResponse = "<rss><channel>" +
                "<item><title>Ansa News 1</title><link>http://ansa.it/1</link><description>Summary 1</description><pubDate>Tue, 24 Mar 2026 10:00:00 +0100</pubDate></item>" +
                "<item><title>Ansa News 2</title><link>http://ansa.it/2</link><description>Summary 2</description><pubDate>Tue, 24 Mar 2026 11:00:00 +0100</pubDate></item>" +
                "</channel></rss>";
        
        when(newsClient.fetchNews()).thenReturn(mockRssResponse);
        
        // Mock existing article to test deduplication
        NewsArticle existingArticle = new NewsArticle();
        existingArticle.setUrl("http://ansa.it/2");
        when(newsArticleRepository.findAll()).thenReturn(List.of(existingArticle));

        newsService.aggregateNews();

        verify(newsArticleRepository).saveAll(articlesCaptor.capture());
        List<NewsArticle> savedArticles = articlesCaptor.getValue();
        
        // Should only save Ansa News 1
        assertThat(savedArticles).hasSize(1);
        assertThat(savedArticles.get(0).getTitle()).isEqualTo("Ansa News 1");
        assertThat(savedArticles.get(0).getUrl()).isEqualTo("http://ansa.it/1");
    }

    @Test
    void shouldPreventXxeInjection() {
        // Malicious XML with DOCTYPE
        String xxeXml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n" +
                "<!DOCTYPE test [ <!ENTITY xxe SYSTEM \"file:///etc/passwd\"> ]>\n" +
                "<rss><channel>\n" +
                "  <item>\n" +
                "    <title>&xxe;</title>\n" +
                "    <link>http://ansa.it/xxe</link>\n" +
                "    <description>Summary</description>\n" +
                "  </item>\n" +
                "</channel></rss>";

        when(newsClient.fetchNews()).thenReturn(xxeXml);
        when(newsArticleRepository.findAll()).thenReturn(List.of());

        // This should not throw an exception but rather disallow DOCTYPE or return empty/ignored entity
        // In our case, factory.setFeature("...disallow-doctype-decl", true) will cause builder.parse to throw an Exception
        newsService.aggregateNews();

        // Verify that NO articles were saved because parsing should have failed (caught in try-catch in aggregateNews)
        verify(newsArticleRepository, never()).saveAll(any());
    }
}
