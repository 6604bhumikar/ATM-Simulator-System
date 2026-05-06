CREATE DATABASE IF NOT EXISTS bankmanagementsystem;
USE bankmanagementsystem;

CREATE TABLE IF NOT EXISTS signup (
    formno VARCHAR(20) PRIMARY KEY,
    name VARCHAR(100),
    fname VARCHAR(100),
    dob VARCHAR(30),
    gender VARCHAR(20),
    email VARCHAR(100),
    marital VARCHAR(30),
    address VARCHAR(255),
    city VARCHAR(100),
    pincode VARCHAR(20),
    state VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS signup2 (
    formno VARCHAR(20) PRIMARY KEY,
    religion VARCHAR(50),
    category VARCHAR(50),
    income VARCHAR(50),
    education VARCHAR(100),
    occupation VARCHAR(100),
    pan VARCHAR(30),
    aadhar VARCHAR(30),
    seniorcitizen VARCHAR(10),
    existingaccount VARCHAR(10)
);

CREATE TABLE IF NOT EXISTS signup3 (
    formno VARCHAR(20) PRIMARY KEY,
    accounttype VARCHAR(100),
    cardno VARCHAR(30),
    pin VARCHAR(10),
    facility VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS login (
    formno VARCHAR(20),
    cardno VARCHAR(30),
    pin VARCHAR(10),
    PRIMARY KEY (cardno)
);

CREATE TABLE IF NOT EXISTS bank (
    pin VARCHAR(10),
    transaction_date VARCHAR(100),
    mode VARCHAR(20),
    amount VARCHAR(20)
);
