import mysql from 'mysql2';
import dotenv from 'dotenv';
dotenv.config({ path: "../.env" });
import { Connect } from './globalDBFunctions.js';

if (false) {
    createDb();
    createWardsTable();
    createArticlesTable();
    createRegisteredCustomersTable();
    createTemporaryPasswords()
    createPasswordsTable();
    createFilesTable();
    createSendingFilesTable();
    createLinksTable();
    createMessagesTable();
}
async function createDb() {
    console.log(process.env.MYSQL_DATABASE);
    const connection = mysql.createConnection({
        host: process.env.MYSQL_HOST,
        user: process.env.MYSQL_USER,
        password: process.env.MYSQL_PASSWORD
    });
    await connection.promise().query(`CREATE DATABASE ${process.env.MYSQL_DATABASE}`);
};

async function createRegisteredCustomersTable() {
    var createRegisteredCustomersTableQuery = `CREATE TABLE IF NOT EXISTS registered_customers (
        id INT AUTO_INCREMENT PRIMARY KEY,
            nickname VARCHAR(255) NOT NULL,
            first_name VARCHAR(255) NOT NULL,
            last_name VARCHAR(255) NOT NULL,
            email VARCHAR(255) UNIQUE KEY NOT NULL,
            phone VARCHAR(255) NOT NULL,
            cellphone VARCHAR(255) NOT NULL,
            city VARCHAR(255) NOT NULL,
            street VARCHAR(255) NOT NULL,
            building_number INT(10) NOT NULL,
            entity VARCHAR(255) NOT NULL,
            entity_number VARCHAR(50) NOT NULL UNIQUE
                  )`;
    await createQuery(createRegisteredCustomersTableQuery)
}

function createTemporaryPasswords() {
    var createTemporaryPasswordsTableQuery = `CREATE TABLE IF NOT EXISTS temporary_passwords (
        id INT PRIMARY KEY AUTO_INCREMENT,
        email VARCHAR(255) NOT NULL,
        temporary_password VARCHAR(255),
        paswword_creation_date DATETIME
      )`;
    createQuery(createTemporaryPasswordsTableQuery);
}

function createPasswordsTable() {
    var createPasswordsTableQuery = `CREATE TABLE IF NOT EXISTS passwords (
        id INT PRIMARY KEY AUTO_INCREMENT,
        password TEXT NOT NULL,
        FOREIGN KEY (id) REFERENCES registered_customers(id) ON DELETE CASCADE
      )`;
    createQuery(createPasswordsTableQuery);
}

async function createLinksTable() {
    var createLinksTableQuery = `CREATE TABLE IF NOT EXISTS links (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(255) NOT NULL,
        path TEXT NOT NULL
      )`;
    await createQuery(createLinksTableQuery);
}

async function createWardsTable() {
    var createWardsTableQuery = `CREATE TABLE IF NOT EXISTS wards (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(255) NOT NULL
      );`;
    await createQuery(createWardsTableQuery);
}
async function createArticlesTable() {
    var createArticlesTableQuery = `CREATE TABLE IF NOT EXISTS articles(
    id INT PRIMARY KEY AUTO_INCREMENT,
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    ward_id  INT , 
    FOREIGN KEY (ward_id) REFERENCES wards(id) ON DELETE CASCADE
)`;
    await createQuery(createArticlesTableQuery)
}

async function createFilesTable() {
    var createFilesTableQuery = `CREATE TABLE IF NOT EXISTS files(
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    save_path TEXT NOT NULL,
    is_general BOOLEAN NOT NULL
)`;
    await createQuery(createFilesTableQuery);
}

async function createSendingFilesTable() {
    var createSendingFilesTableQuery = `CREATE TABLE IF NOT EXISTS sended_files(
    id INT PRIMARY KEY AUTO_INCREMENT,
        from_id INT NOT NULL,
        to_id INT NOT NULL,
        message TEXT,
        file_id INT NOT NULL,
        signed BOOLEAN NOT NULL,
        FOREIGN KEY (from_id) REFERENCES registered_customers(id) ON DELETE CASCADE,
        FOREIGN KEY (to_id) REFERENCES registered_customers(id) ON DELETE CASCADE,    
        FOREIGN KEY (file_id) REFERENCES files(id) ON DELETE CASCADE

    )`;
    await createQuery(createSendingFilesTableQuery);
}
async function createQuery(createTableQuery) {
    var connection = await Connect();
    connection.query(createTableQuery, function (err, result) {
        if (err) throw err;
        console.log("Table created!");
    })
    
}

async function createMessagesTable() {
    var createMessagesTableQuery = `CREATE TABLE IF NOT EXISTS messages(
    id INT PRIMARY KEY AUTO_INCREMENT,
    from_email VARCHAR(255) NOT NULL,
    body TEXT,
    sent_time DATETIME,
    is_read BOOLEAN NOT NULL
)`;
    await createQuery(createMessagesTableQuery);
}
// INSERT INTO customers (
//     nickname,
//     first_name,
//     last_name,
//     email,
//     phone,
//     cellphone,
//     city,
//     street,
//     building_number,
//     entity,
//     entity_number
//   )
//   VALUES (
//     'Bard',
//     'Bard',
//     'Language Model',
//     'bard@example.com',
//     '+972-54-1234567',
//     '+454-56565656',
//     'תל אביב',
//     'הרצל 102',
//     4,
//     'חברה',
//     '1234567890'
//   );