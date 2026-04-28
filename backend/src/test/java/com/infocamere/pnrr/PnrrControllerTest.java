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

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("test")
@TestPropertySource(locations="classpath:application-test.properties")
class PnrrControllerTest {

    @Autowired
    private TestRestTemplate restTemplate;

    @Autowired
    private PnrrProjectRepository repository;

    @BeforeEach
    void setUp() {
        repository.deleteAll();
        PnrrProject project = new PnrrProject();
        project.setCup("CUP-REAL-123");
        project.setTitle("Real Test Project");
        project.setSector("Digital");
        project.setRegion("Lazio");
        project.setTotalFunding(new BigDecimal("1000.50"));
        repository.save(project);
    }

    @Test
    void shouldReturnPaginatedProjects() {
        ResponseEntity<String> response = restTemplate.getForEntity("/api/pnrr/projects?page=0&size=10", String.class);
        
        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(response.getBody()).contains("CUP-REAL-123");
        assertThat(response.getBody()).contains("Real Test Project");
    }

    @Test
    void shouldNotLeakInformationOnInvalidSortParameter() {
        // Request with non-existent field to trigger PropertyReferenceException
        ResponseEntity<String> response = restTemplate.getForEntity("/api/pnrr/projects?sort=nonExistentField,asc", String.class);
        
        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST);
        // Should contain generic message instead of internal field details
        assertThat(response.getBody()).isEqualTo("Invalid request parameter: the specified field does not exist.");
        // Verify it DOES NOT contain internal details (like "No property 'nonExistentField' found")
        assertThat(response.getBody()).doesNotContain("nonExistentField");
    }
}
