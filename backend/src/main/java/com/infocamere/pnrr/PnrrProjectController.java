package com.infocamere.pnrr;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/pnrr/projects")
@CrossOrigin(origins = "*")
public class PnrrProjectController {

    @Autowired
    private PnrrProjectRepository projectRepository;

    /**
     * Endpoint richiamato dal frontend per scaricare il CSV mensile dei progetti.
     */
    @GetMapping("/stats/monthly")
    public ResponseEntity<List<Map<String, Object>>> getMonthlyStats() {
        try {
            List<Map<String, Object>> stats = projectRepository.getMonthlyStats();
            
            if (stats == null || stats.isEmpty()) {
                return ResponseEntity.noContent().build();
            }
            
            return ResponseEntity.ok(stats);
            
        } catch (Exception e) {
            System.err.println("Errore durante il recupero delle statistiche: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}