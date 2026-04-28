package com.infocamere.pnrr;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

@Component
public class PnrrClient {

    private final WebClient webClient;

    public PnrrClient(WebClient.Builder webClientBuilder, @Value("${pnrr.api.base-url:https://raw.githubusercontent.com}") String baseUrl) {
        this.webClient = webClientBuilder
                .baseUrl(baseUrl)
                .build();
    }

    public String fetchData() {
        try {
            return this.webClient.get()
                    .uri("/teamdigitale/padigitale2026-opendata/main/data/candidature_comuni_finanziate.json") 
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();
        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch PNRR data", e);
        }
    }
}
