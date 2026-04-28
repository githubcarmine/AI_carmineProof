package com.infocamere.pnrr;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Captor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.fasterxml.jackson.databind.ObjectMapper;

import java.math.BigDecimal;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PnrrDataServiceTest {

    @Mock
    private PnrrClient pnrrClient;

    @Mock
    private PnrrProjectRepository pnrrProjectRepository;

    private ObjectMapper objectMapper = new ObjectMapper();

    private PnrrDataService pnrrDataService;

    @Captor
    private ArgumentCaptor<List<PnrrProject>> projectsCaptor;

    @org.junit.jupiter.api.BeforeEach
    void setUp() {
        pnrrDataService = new PnrrDataService(pnrrClient, pnrrProjectRepository, objectMapper);
    }

    @Test
    void shouldParseDeduplicateAndSaveData() {
        String mockJson = "[" +
                "{\"codice_cup\":\"CUP1\",\"avviso\":\"Project 1\",\"ente\":\"Ente 1\",\"tipologia_ente\":\"T1\",\"regione\":\"R1\",\"importo_finanziamento\":100,\"data_finanziamento\":\"2024-01-01\",\"stato_candidatura\":\"S1\"}," +
                "{\"codice_cup\":\"CUP2\",\"avviso\":\"Project 2\",\"ente\":\"Ente 2\",\"tipologia_ente\":\"T2\",\"regione\":\"R2\",\"importo_finanziamento\":200,\"data_finanziamento\":\"2024-01-02\",\"stato_candidatura\":\"S2\"}" +
                "]";
        when(pnrrClient.fetchData()).thenReturn(mockJson);

        // Mock existing CUP1
        PnrrProject existing = new PnrrProject();
        existing.setCup("CUP1");
        when(pnrrProjectRepository.findAll()).thenReturn(List.of(existing));

        List<PnrrProject> projects = pnrrDataService.processData();

        // Only CUP2 should be in the returned list and saved
        assertThat(projects).hasSize(1);
        assertThat(projects.get(0).getCup()).isEqualTo("CUP2");

        verify(pnrrProjectRepository).saveAll(projectsCaptor.capture());
        assertThat(projectsCaptor.getValue()).hasSize(1);
        assertThat(projectsCaptor.getValue().get(0).getCup()).isEqualTo("CUP2");
    }
}

