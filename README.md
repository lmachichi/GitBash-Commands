# Git Bash Commands Library

Bibliothèque personnelle de commandes Git Bash pour Windows.

## Organisation

| Dossier | Description |
|---|---|
| 01-navigation | Navigation et recherche de fichiers |
| 02-java | Java et JDK |
| 03-maven | Maven et Maven Wrapper |
| 04-git-github | Git et GitHub |
| 05-spring-boot | Spring Boot |
| 06-database | MySQL, MariaDB et PostgreSQL |
| 07-docker | Docker |
| 08-windows | Commandes Windows |
| 09-projects | Réservé aux besoins futurs |
| scripts | Scripts shell automatisés |

## Scripts disponibles

| Script | Fonction |
|---|---|
| git-status.sh | Vérifier l'état Git |
| maven-test.sh | Exécuter les tests Maven |
| maven-build.sh | Construire un projet Maven |

## Alias Bash

| Alias | Fonction |
|---|---|
| gst | Git Status |
| mtest | Maven Test |
| mbuild | Maven Build |

## Utilisation

Les fichiers Markdown documentent les commandes.
Les scripts shell automatisent les opérations répétitives.

Exécuter les scripts depuis la racine du projet concerné.

## Application web

L'application web se trouve à la racine du dépôt. Elle lit les fichiers Markdown des dossiers de catégories : ces fichiers restent la source de référence des commandes.

Pour lancer le site sur ton ordinateur, vérifie que Node.js est installé, puis ouvre un terminal dans ce dossier et exécute :

```bash
node server.js
```

Ouvre ensuite `http://localhost:8000` dans ton navigateur. Le petit serveur local permet au navigateur de charger les fichiers Markdown sans installer de dépendance.

Pour publier le site avec GitHub Pages :

1. Ouvre **Settings** dans le dépôt GitHub.
2. Dans **Pages**, choisis **Deploy from a branch**.
3. Sélectionne la branche `main` et le dossier `/(root)`, puis clique sur **Save**.
4. GitHub affichera l'adresse du site dans la même page après la publication.

## Sécurité

- Ne jamais enregistrer de mots de passe dans les fichiers Markdown.
- Ne jamais publier de clés JWT ou secrets dans GitHub.
- Utiliser des variables d'environnement pour les informations sensibles.
