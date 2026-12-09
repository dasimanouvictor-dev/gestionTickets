package com.groupe12.gestiontickets.repository;

import com.groupe12.gestiontickets.model.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.List;

public interface TicketRepository extends JpaRepository<Ticket, Long>, JpaSpecificationExecutor<Ticket> {
    List<Ticket> findByDemandeurIdOrderByDateCreationDesc(Long demandeurId);
    List<Ticket> findByTechnicienIdOrderByDateCreationDesc(Long technicienId);
    boolean existsByCategorieId(Long categorieId);
}
