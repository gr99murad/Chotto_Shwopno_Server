# chotto-showpno API

This repository contains the backend API for the `chotto-showpno` application. This guide will help you set up the project locally, configure the database, and get the API running.

---

## Table of Contents

* [Getting Started](#getting-started)
* [Prerequisites](#prerequisites)
* [Database Setup](#database-setup)
* [Project Installation](#project-installation)
* [Environment Variables](#environment-variables)

---

## Getting Started

Follow these steps to get the project up and running on your local machine.

### Prerequisites

You will need **XAMPP** to run an Apache server and MySQL database.

* Download XAMPP from the official website: [https://www.apachefriends.org/download.html](https://www.apachefriends.org/download.html)

### Database Setup

1.  **Start XAMPP:**
    * Once XAMPP is installed, open the XAMPP Control Panel.
    * **Start** both **Apache** and **MySQL** services.

2.  **Access phpMyAdmin:**
    * Open your web browser and navigate to: [http://localhost/phpmyadmin/](http://localhost/phpmyadmin/)

3.  **Create Database:**
    * In phpMyAdmin, click on **"New"** on the left sidebar to create a new database.
    * Name the new database `showpno`.

4.  **Import SQL Queries:**
    * Select the newly created `showpno` database from the left sidebar.
    * Click on the **"SQL"** tab in the top menu.
    * Paste all the following SQL queries into the text area and click **"Go"** to execute them.

    ```sql
    CREATE TABLE Users (
        UniqueID INT AUTO_INCREMENT PRIMARY KEY,
        Name VARCHAR(100) NOT NULL,
        PhoneNumber VARCHAR(20) NOT NULL,
        Email VARCHAR(100),
        Password VARCHAR(255),
        Gender ENUM('Male', 'Female', 'Other'),
        Location VARCHAR(255),
        TeacherOrStudentID VARCHAR(100),
        BloodDonor BOOLEAN DEFAULT 0,
        Volunteer BOOLEAN DEFAULT 0,
        Image TEXT,
        Role ENUM('User', 'Admin') NOT NULL DEFAULT 'User'
    );

    CREATE TABLE AboutUs (
        UniqueID INT AUTO_INCREMENT PRIMARY KEY,
        Title VARCHAR(100) NOT NULL,
        Description TEXT,
        Images TEXT
    );

    CREATE TABLE Advisor (
        UniqueID INT AUTO_INCREMENT PRIMARY KEY,
        Title VARCHAR(100) NOT NULL,
        Description TEXT,
        Image TEXT
    );

    CREATE TABLE Categories (
        UniqueID INT AUTO_INCREMENT PRIMARY KEY,
        NoOfCategory INT,
        Title VARCHAR(100),
        Description TEXT
    );

    CREATE TABLE Campaign (
        UniqueID INT AUTO_INCREMENT PRIMARY KEY,
        Title VARCHAR(100),
        Description TEXT,
        Images TEXT
    );

    CREATE TABLE SaveChildren (
        UniqueID INT AUTO_INCREMENT PRIMARY KEY,
        Mail VARCHAR(100) NOT NULL,
        Password VARCHAR(255) NOT NULL
    );

    CREATE TABLE Emergency (
        UniqueID INT AUTO_INCREMENT PRIMARY KEY,
        Title VARCHAR(100) NOT NULL,
        Location VARCHAR(255),
        PhoneNumbers VARCHAR(100),
        Type ENUM('Police', 'Ambulance', 'Fire Service') NOT NULL
    );
    ```

### Project Installation

1.  **Clone the repository** (if you haven't already).
2.  **Navigate into the project directory** in your terminal:
    ```bash
    cd chotto-showpno/
    ```
3.  **Install dependencies:**
    ```bash
    npm i
    ```
4.  **Start the development server:**
    ```bash
    npm run dev
    ```

### API Endpoints

Once the server is running, you can access the API endpoints from the following base URL:

`http://localhost:3000/api/v1`

And you can access the API Documentation from the following base URL: 
`http://localhost:3000/api-docs`

---
### Environment Variables

Create a file named `.env` in the root directory of your project (where `package.json` is located) and add the following configuration. Remember to replace placeholder values like `your_very_strong_and_long_jwt_secret_key_please_change_this_!@#$%^&*()` with your actual secret keys and desired passwords.

```env
# Server Configuration
NODE_ENV=development
PORT=3000

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=showpno
DB_PORT=3306

# JWT Configuration
JWT_SECRET=your_very_strong_and_long_jwt_secret_key_please_change_this_!@#$%^&*()
JWT_EXPIRATION=15d

# CORS Configuration
# Comma-separated list of allowed origins. No spaces around commas.
CORS_ORIGIN=http://localhost:8080,http://localhost:3000,http://localhost:5173

# Default Admin Credentials (for initial setup in DB)
DEFAULT_ADMIN_EMAIL=admin@example.com
DEFAULT_ADMIN_PASSWORD=AdminPassword123! # Choose a strong password
DEFAULT_ADMIN_NAME=Default Admin User
DEFAULT_ADMIN_PHONE=01000000000
