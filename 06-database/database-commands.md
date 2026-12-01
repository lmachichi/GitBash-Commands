# Bases de données

## Variables d'environnement

export DB_URL="jdbc:mariadb://localhost:3306/database"
export DB_USERNAME="username"

## Vérification

echo $DB_URL
echo $DB_USERNAME

## MariaDB

mariadb -u username -p -h localhost -P 3306

## MySQL

mysql -u username -p -h localhost -P 3306

## Informations de connexion

Ne jamais enregistrer les mots de passe dans les fichiers Markdown.
Ne jamais publier les secrets dans GitHub.

## Spring Boot

Vérifier les propriétés :
spring.datasource.url
spring.datasource.username
spring.datasource.password

## Migrations

./mvnw flyway:info

Attention :
Vérifier la configuration de Flyway avant toute migration destructive.
