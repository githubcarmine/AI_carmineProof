package com.infocamere.pnrr;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

@Component
public class NewsClient {

    private final WebClient webClient;

    public NewsClient(WebClient.Builder webClientBuilder, @Value("${news.api.base-url:https://www.ansa.it}") String baseUrl) {
        this.webClient = webClientBuilder
                .baseUrl(baseUrl)
                .build();
    }

    public String fetchNews() {
        try {
            return this.webClient.get()
                    .uri("/sito/notizie/politica/politica_rss.xml")
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();
        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch news data from RSS", e);
        }
    }
}
