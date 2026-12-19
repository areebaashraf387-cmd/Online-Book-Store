CREATE DATABASE online_book_store;

USE online_book_store;

CREATE TABLE books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    book_acc_no VARCHAR(30) NOT NULL UNIQUE,
    book_title VARCHAR(255) NOT NULL,
    book_writer VARCHAR(100) NOT NULL,
    book_type VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    edition VARCHAR(50) NOT NULL,
    publisher VARCHAR(150) NOT NULL
);
