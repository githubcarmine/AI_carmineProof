package com.infocamere.pnrr;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@RequestMapping("/api/pnrr/projects")
@CrossOrigin(origins = "${app.cors.allowed-origins:http://localhost:5173}")
public class PnrrController {

    private final PnrrProjectRepository repository;

    public PnrrController(PnrrProjectRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public Page<PnrrProject> getProjects(Pageable pageable) {
        return repository.findAll(pageable);
    }
}
