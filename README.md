# Backend – Gestion des tickets (Spring Boot)

API REST du projet « gestion des tickets dans une entreprise » (groupe 12).
Front prévu : React + Vite + Tailwind CSS + React Router + Axios, échanges en JSON.

## Démarrage rapide

Prérequis : Java 21 et Maven (ou le Maven intégré à IntelliJ).

```bash
mvn spring-boot:run
```

L'API démarre sur `http://localhost:8080` avec une base **H2 en mémoire** : rien à installer.
Les données sont perdues à chaque arrêt, ce qui est pratique pour tester.

**MariaDB** (données conservées) : créez un utilisateur puis lancez

```bash
mvn spring-boot:run -Dspring-boot.run.profiles=mariadb
# variables facultatives : DB_USER, DB_PASSWORD (voir application-mariadb.properties)
```

### Comptes de démonstration (créés au premier démarrage)

| Rôle | Email | Mot de passe |
|---|---|---|
| Administrateur | admin@entreprise.com | Admin123! |
| Technicien | technicien@entreprise.com | Technicien123! |
| Employé | employe@entreprise.com | Employe123! |

À désactiver en production : `app.init.enabled=false`. Définissez aussi la variable d'environnement `JWT_SECRET` (32 caractères minimum).

## Utiliser ce code dans votre projet IntelliJ existant

1. Copiez le dossier `src/main/java/com/groupe12/gestiontickets` et les deux fichiers `application*.properties`.
2. Dans votre `pom.xml`, gardez votre version de Spring Boot et ajoutez les dépendances absentes (voir `pom.xml` : validation, security, oauth2-resource-server, h2, mariadb-java-client).
3. Si votre package de base n'est pas `com.groupe12.gestiontickets`, renommez-le (clic droit > Refactor > Rename).

## Parcours d'un ticket

1. L'**employé** crée le ticket (titre, description, catégorie) : statut `NOUVEAU`, **sans priorité**.
2. L'**administrateur** l'attribue à un technicien : `ASSIGNE`.
3. Le **technicien** définit la priorité, puis prend le ticket en charge : `EN_COURS`.
4. Le **technicien** le marque résolu : `RESOLU`.
5. L'**employé** confirme (`FERME`) ou rejette (retour à `EN_COURS`).

Chaque changement de statut ajoute une ligne à l'historique.

## Routes

Toutes les routes sauf `/api/auth/login` exigent l'en-tête `Authorization: Bearer <jeton>`.

| Méthode | Route | Rôle(s) | Corps JSON |
|---|---|---|---|
| POST | `/api/auth/login` | public | `{ "email", "motDePasse" }` |
| GET | `/api/auth/me` | connecté | |
| POST | `/api/tickets` | EMPLOYE | `{ "titre", "description", "categorieId" }` |
| GET | `/api/tickets/mes-tickets` | EMPLOYE | |
| GET | `/api/tickets/assignes` | TECHNICIEN | |
| GET | `/api/tickets` | ADMINISTRATEUR | filtres : `statut`, `priorite`, `categorieId`, `sansPriorite`, `sansTechnicien`, `page`, `taille` |
| GET | `/api/tickets/{id}` | selon le rôle | détail + commentaires + historique |
| PATCH | `/api/tickets/{id}/assignation` | ADMINISTRATEUR | `{ "technicienId" }` |
| PATCH | `/api/tickets/{id}/priorite` | TECHNICIEN (assigné) | `{ "priorite": "BASSE\|MOYENNE\|HAUTE\|CRITIQUE" }` |
| PATCH | `/api/tickets/{id}/statut` | TECHNICIEN / EMPLOYE | `{ "statut": "EN_COURS\|RESOLU\|FERME" }` |
| POST | `/api/tickets/{id}/commentaires` | EMPLOYE, TECHNICIEN | `{ "contenu" }` |
| GET | `/api/categories` | connecté | |
| POST, PUT, DELETE | `/api/categories[/{id}]` | ADMINISTRATEUR | `{ "nom", "description" }` |
| GET | `/api/utilisateurs`, `/api/utilisateurs/techniciens` | ADMINISTRATEUR | |
| POST | `/api/utilisateurs` | ADMINISTRATEUR | `{ "nom", "email", "motDePasse", "role" }` |
| PUT | `/api/utilisateurs/{id}` | ADMINISTRATEUR | `{ "nom", "role", "motDePasse"? }` |
| PATCH | `/api/utilisateurs/{id}/activation` | ADMINISTRATEUR | `{ "actif": true\|false }` |

Réponse de connexion : `{ "token", "type": "Bearer", "expireDans": 86400, "utilisateur": { "id", "nom", "email", "role", "actif" } }`.

`GET /api/tickets` renvoie `{ "contenu": [...], "page", "taille", "totalElements", "totalPages" }`.
Dans un ticket, `priorite` vaut `null` tant que le technicien ne l'a pas définie.

### Erreurs (format unique)

```json
{ "status": 400, "message": "Données invalides", "erreurs": { "titre": "Le titre est obligatoire" }, "timestamp": "..." }
```

| Code | Cas |
|---|---|
| 400 | données invalides, valeur d'énumération inconnue |
| 401 | jeton absent/expiré, identifiants incorrects, compte désactivé |
| 403 | rôle insuffisant, ticket non accessible |
| 404 | ressource introuvable |
| 409 | transition de statut interdite, règle de gestion violée |

## Brancher le front React (Axios)

```js
import axios from "axios";

export const api = axios.create({ baseURL: "http://localhost:8080/api" });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (reponse) => reponse,
  (erreur) => {
    if (erreur.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(erreur);
  }
);
```

CORS autorise `http://localhost:5173` (Vite). Pour une autre adresse : `app.cors.allowed-origins`.

## Structure

```
controller/  routes REST            service/   règles de gestion (@Transactional)
dto/         requêtes et réponses   repository/ Spring Data JPA
model/       entités et énumérations security/  JWT, CORS, droits par rôle
exception/   erreurs métier         config/    données de démonstration
```

## Tests

```bash
mvn test
```

`TicketServiceTest` vérifie les règles de gestion sans base de données (priorité obligatoire avant la prise en charge, transitions interdites, droits du demandeur et du technicien).

## Points à valider avec le groupe

- **Priorité** : seul le technicien assigné la définit (et peut la modifier tant que le ticket est `ASSIGNE` ou `EN_COURS`), et elle est obligatoire avant de passer en `EN_COURS`. L'administrateur ne peut pas la modifier.
- **Authentification** : jeton JWT (HS256) valable 24 h ; un compte désactivé est refusé à la connexion et sur chaque requête.
- **Base de données** : H2 par défaut, MariaDB en option ; `ddl-auto=update` convient au développement, pas à la production.
