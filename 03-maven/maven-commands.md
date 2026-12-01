# Maven et Maven Wrapper

## Vérification

./mvnw --version

## Cycle de compilation

./mvnw clean
./mvnw compile
./mvnw test
./mvnw package
./mvnw verify

## Commandes combinées

./mvnw clean compile
./mvnw clean test
./mvnw clean package
./mvnw clean verify

## Spring Boot

./mvnw spring-boot:run

## Dépendances

./mvnw dependency:tree

## Informations du projet

grep -nE 'java.version|maven.compiler.release|spring-boot-starter-parent' pom.xml

## Notes

./mvnw utilise le Maven Wrapper.
Sur Git Bash, préférer ./mvnw aux syntaxes PowerShell.

## Diagnostic Maven

```bash
./mvnw --version
./mvnw help:effective-pom
./mvnw help:active-profiles
```

## Compilation et tests

```bash
./mvnw clean compile
./mvnw test
./mvnw clean verify
```

## Tests ciblés

```bash
./mvnw -Dtest=NomDeLaClasseTest test
./mvnw -Dtest=NomDeLaClasseTest#nomDeLaMethode test
```

## Dépendances

```bash
./mvnw dependency:tree
./mvnw dependency:resolve
./mvnw dependency:analyze
```

## Nettoyage

```bash
./mvnw clean
```

## Ignorer les tests

```bash
./mvnw package -DskipTests
./mvnw package -Dmaven.test.skip=true
```

Attention :
- `-DskipTests` compile les tests mais ne les exécute pas.
- `-Dmaven.test.skip=true` ignore aussi leur compilation.

## Informations du projet

```bash
grep -n "<version>" pom.xml
grep -n "<artifactId>" pom.xml
grep -n "java.version" pom.xml
```
