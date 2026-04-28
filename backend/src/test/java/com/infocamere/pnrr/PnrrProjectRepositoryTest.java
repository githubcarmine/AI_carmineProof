package com.infocamere.pnrr;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.ActiveProfiles;

import java.math.BigDecimal;
import java.time.LocalDate;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@ActiveProfiles("test")
@TestPropertySource(locations="classpath:application-test.properties")
class PnrrProjectRepositoryTest {

    @Autowired
    private PnrrProjectRepository repository;

    @Test
    void shouldSaveAndRetrieveProject() {
        PnrrProject project = new PnrrProject();
        project.setCup("CUP12345");
        project.setTitle("Digitalization of public services");
        project.setDescription("Project to improve digital services in the municipality");
        project.setSector("Digitalization");
        project.setRegion("Lombardy");
        project.setTotalFunding(new BigDecimal("1500000.00"));
        project.setStartDate(LocalDate.of(2023, 1, 1));
        project.setStatus("In Progress");

        PnrrProject savedProject = repository.save(project);
        assertThat(savedProject.getId()).isNotNull();

        PnrrProject retrievedProject = repository.findById(savedProject.getId()).orElse(null);
        assertThat(retrievedProject).isNotNull();
        assertThat(retrievedProject.getCup()).isEqualTo("CUP12345");
        assertThat(retrievedProject.getTotalFunding()).isEqualByComparingTo("1500000.00");
    }
}
