package com.groupe12.gestiontickets.service;

import com.groupe12.gestiontickets.dto.CategorieDto;
import com.groupe12.gestiontickets.exception.ConflitException;
import com.groupe12.gestiontickets.exception.RessourceIntrouvableException;
import com.groupe12.gestiontickets.model.Categorie;
import com.groupe12.gestiontickets.repository.CategorieRepository;
import com.groupe12.gestiontickets.repository.TicketRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class CategorieService {

    private final CategorieRepository categories;
    private final TicketRepository tickets;

    public CategorieService(CategorieRepository categories, TicketRepository tickets) {
        this.categories = categories;
        this.tickets = tickets;
    }

    @Transactional(readOnly = true)
    public List<CategorieDto.Response> lister() {
        return categories.findAll(Sort.by("nom")).stream().map(CategorieDto.Response::from).toList();
    }

    public CategorieDto.Response creer(CategorieDto.Request requete) {
        String nom = requete.nom().trim();
        if (categories.existsByNomIgnoreCase(nom)) {
            throw new ConflitException("Cette catégorie existe déjà : " + nom);
        }
        return CategorieDto.Response.from(categories.save(new Categorie(nom, requete.description())));
    }

    public CategorieDto.Response modifier(Long id, CategorieDto.Request requete) {
        Categorie categorie = trouver(id);
        String nom = requete.nom().trim();
        if (!categorie.getNom().equalsIgnoreCase(nom) && categories.existsByNomIgnoreCase(nom)) {
            throw new ConflitException("Cette catégorie existe déjà : " + nom);
        }
        categorie.setNom(nom);
        categorie.setDescription(requete.description());
        return CategorieDto.Response.from(categories.save(categorie));
    }

    /** une catégorie utilisée par au moins un ticket ne peut pas être supprimée. */
    public void supprimer(Long id) {
        Categorie categorie = trouver(id);
        if (tickets.existsByCategorieId(id)) {
            throw new ConflitException("Catégorie utilisée par des tickets : suppression impossible");
        }
        categories.delete(categorie);
    }

    private Categorie trouver(Long id) {
        return categories.findById(id)
                .orElseThrow(() -> new RessourceIntrouvableException("Catégorie introuvable : " + id));
    }
}
