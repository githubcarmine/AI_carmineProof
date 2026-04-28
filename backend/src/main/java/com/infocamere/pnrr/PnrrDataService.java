package com.infocamere.pnrr;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class PnrrDataService {

    private final PnrrClient pnrrClient;
    private final PnrrProjectRepository pnrrProjectRepository;
    private final ObjectMapper objectMapper;

    public PnrrDataService(PnrrClient pnrrClient, PnrrProjectRepository pnrrProjectRepository, ObjectMapper objectMapper) {
        this.pnrrClient = pnrrClient;
        this.pnrrProjectRepository = pnrrProjectRepository;
        this.objectMapper = objectMapper;
    }

    public List<PnrrProject> processData() {
        String jsonData = pnrrClient.fetchData();
        List<PnrrProject> projects = new ArrayList<>();
        
        Set<String> existingCups = pnrrProjectRepository.findAll().stream()
                .map(PnrrProject::getCup)
                .filter(cup -> cup != null)
                .collect(Collectors.toSet());

        try {
            JsonNode rootArray = objectMapper.readTree(jsonData);
            for (JsonNode node : rootArray) {
                String cup = node.path("codice_cup").asText(null);
                
                if (cup != null && !existingCups.contains(cup)) {
                    PnrrProject project = new PnrrProject();
                    project.setCup(cup);
                    project.setTitle(node.path("avviso").asText(null));
                    project.setDescription(node.path("ente").asText(null));
                    project.setSector(node.path("tipologia_ente").asText(null));
                    project.setRegion(node.path("regione").asText(null));
                    
                    String funding = node.path("importo_finanziamento").asText(null);
                    if (funding != null && !funding.isEmpty()) {
                        project.setTotalFunding(new BigDecimal(funding));
                    }

                    String startDate = node.path("data_finanziamento").asText(null);
                    if (startDate != null && !startDate.isEmpty()) {
                        try {
                            project.setStartDate(LocalDate.parse(startDate));
                        } catch (Exception ex) {
                            // ignore parsing exception
                        }
                    }

                    project.setStatus(node.path("stato_candidatura").asText(null));
                    projects.add(project);
                    existingCups.add(cup);
                }
                
                // Limit to 1000 items for performance
                if (projects.size() >= 1000) {
                    break;
                }
            }
            if (!projects.isEmpty()) {
                pnrrProjectRepository.saveAll(projects);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        return projects;
    }
}
