package com.infocamere.pnrr;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Map;

@Repository
public interface PnrrProjectRepository extends JpaRepository<PnrrProject, Long> {

    /**
     * Recupera le statistiche mensili raggruppate per mese e settore.
     */
    @Query(value = """
            SELECT 
                DATE_FORMAT(start_date, '%Y-%m') AS mese, 
                sector AS settore, 
                COUNT(id) AS numero_progetti, 
                SUM(total_funding) AS totale_finanziato
            FROM pnrr_projects 
            WHERE start_date IS NOT NULL
            GROUP BY DATE_FORMAT(start_date, '%Y-%m'), sector
            ORDER BY mese DESC, totale_finanziato DESC
            """, nativeQuery = true)
    List<Map<String, Object>> getMonthlyStats();
}