# ATM Simulator System

This project is a Java Swing ATM simulator backed by MySQL.

## Requirements

- JDK 8 or newer
- MySQL running locally
- Gradle, or the included NetBeans project

## Database setup

Log in to MySQL and run:

```sql
SOURCE database.sql;
```

The app expects this local connection:

```text
jdbc:mysql://localhost:3306/bankmanagementsystem
user: root
password: root
```

If your MySQL username or password is different, update `src/ASimulatorSystem/Conn.java`.

## Run with Gradle

```powershell
gradle run
```

Gradle downloads the MySQL Connector/J runtime dependency automatically.

## Run with NetBeans

Open the `ATM-Simulator-System` folder as a NetBeans Java project and run it. The main class is:

```text
ASimulatorSystem.Login
```
