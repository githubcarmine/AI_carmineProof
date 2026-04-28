package com.infocamere.pnrr;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PnrrProjectRepository extends JpaRepository<PnrrProject, Long> {
}
