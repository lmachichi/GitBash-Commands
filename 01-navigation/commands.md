# Navigation Git Bash

## Répertoires

| Commande | Description |
|---|---|
| pwd | Afficher le répertoire actuel |
| ls | Lister les fichiers |
| ls -la | Afficher tous les fichiers |
| cd ~ | Aller au répertoire utilisateur |
| cd .. | Revenir au dossier parent |
| cd /e/Backend | Accéder au disque E |
| cd - | Revenir au répertoire précédent |
| clear | Nettoyer le terminal |

## Recherche

| Commande | Description |
|---|---|
| find . -name "*.java" | Trouver les fichiers Java |
| grep -rn "mot" . | Rechercher un texte |
| history | Afficher l'historique |
| history | tail -n 50 | `history \| tail -n 50` | Afficher les 50 dernières commandes |

## Fichiers

| Commande | Description |
|---|---|
| mkdir dossier | Créer un dossier |
| touch fichier.txt | Créer un fichier |
| cat fichier.txt | Lire un fichier |
| cp source destination | Copier |
| mv source destination | Déplacer ou renommer |
| rm fichier | Supprimer un fichier |

Attention : rm -rf supprime récursivement sans confirmation.

## Recherche avancée de fichiers

```bash
find . -type f -name "*.java"
find . -type f -name "*.sql"
find . -type d -name "target"
find . -type f -name "*.md"
```

## Recherche de contenu

```bash
grep -rn "mot" .
grep -rn "TODO" --include="*.java" .
grep -rn "password" --include="*.properties" .
```

## Taille des fichiers et dossiers

```bash
du -sh .
du -ah . | sort -rh | head -n 20
```

## Informations sur les fichiers

```bash
file nom-fichier
stat nom-fichier
```

## Arborescence

```bash
find . -maxdepth 2 -type d
find . -maxdepth 3 -type f
```

## Nettoyage

```bash
clear
history -c
```

Attention : `history -c` efface l'historique de commandes de la session courante.
