# Spring Boot

## Démarrage

./mvnw spring-boot:run

## Démarrage avec un profil

./mvnw spring-boot:run -Dspring-boot.run.profiles=dev

./mvnw spring-boot:run -Dspring-boot.run.profiles=prod

## Génération du JAR

./mvnw clean package

## Exécution du JAR

java -jar target/expense-0.0.1-SNAPSHOT.jar

## Exécution avec profil

java -jar target/expense-0.0.1-SNAPSHOT.jar --spring.profiles.active=local

java -jar target/expense-0.0.1-SNAPSHOT.jar --spring.profiles.active=prod

## Port du serveur

netstat -ano | findstr :8080

## Variables d'environnement

echo $DB_URL
echo $DB_USERNAME

## Bonnes pratiques

Ne jamais mettre les mots de passe directement dans le code.
Utiliser les variables d'environnement pour les secrets.
Vérifier le profil actif avant de lancer l'application.
