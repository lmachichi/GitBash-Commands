# Git et GitHub

## Vérification

git status
git log --oneline -10
git branch
git remote -v

## Modifications

git diff
git diff --staged
git add .
git add nom-du-fichier
git commit -m "message"

## Synchronisation

git fetch origin
git pull origin main
git push origin main

## Fichiers

git ls-files
git check-ignore -v nom-du-fichier

## Branches

git branch nouvelle-branche
git switch nouvelle-branche
git switch main

## Historique

git log --oneline --graph --all

## Bonnes pratiques

Toujours vérifier git status avant un commit.
Examiner git diff avant git add.
Ne jamais committer des mots de passe ou des secrets.

## Historique avancé

```bash
git log -p -5
git show HEAD
git diff HEAD~1 HEAD
```

## Gestion avancée des branches

```bash
git branch -a
git switch -c nouvelle-branche
git branch -d nom-branche
git branch -D nom-branche
```

## Annuler des modifications

```bash
git restore nom-fichier
git restore --staged nom-fichier
git revert HEAD
```

## Sauvegarde temporaire (Stash)

```bash
git stash
git stash list
git stash pop
git stash apply
git stash drop
```

## Synchronisation avancée

```bash
git fetch --all
git pull --rebase
git push -u origin nom-branche
```

## Diagnostic

```bash
git status --short
git diff --check
git fsck
```

## Attention

- `git restore` peut supprimer des modifications locales.
- `git branch -D` force la suppression d'une branche.
- `git stash drop` supprime une sauvegarde temporaire.
- `git revert` crée un commit qui annule un commit précédent.
