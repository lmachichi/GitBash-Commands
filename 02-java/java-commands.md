# Java et JDK

## Vérification

java -version
javac -version
where.exe java

## Compilation

javac Main.java

## Exécution

java Main

## Variables d'environnement

echo $JAVA_HOME
echo $PATH

## Informations

java --version
javac --version

## Notes

Vérifier la version du JDK avant de compiler un projet.
Utiliser une version compatible avec le pom.xml.

## Diagnostic Java

```bash
java -version
javac -version
where.exe java
where.exe javac
echo $JAVA_HOME
```

## Compilation avec options

```bash
javac -d out Main.java
javac -cp "lib/*" -d out Main.java
```

## Exécution avec classpath

```bash
java -cp out Main
java -cp "out;lib/*" Main
```

## Variables d'environnement

```bash
export JAVA_HOME="/c/Program Files/Java/jdk-XX"
export PATH="$JAVA_HOME/bin:$PATH"
```

Remplacer `jdk-XX` par le nom réel du dossier JDK.

## Recherche de fichiers Java

```bash
find . -type f -name "*.java"
find . -type f -name "*.class"
```

## Notes

Utiliser un JDK compatible avec la version Java du projet.
