package com.infocamere.pnrr;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // Puoi aggiungere qui query customizzate in futuro (es. findByEmail)
}