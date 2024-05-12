import mysql from 'mysql2';
import dotenv from 'dotenv';
dotenv.config({ path: "../.env" });


if (false)
    createDb();

async function createDb() {
    const connection = mysql.createConnection({
        host: process.env.MYSQL_HOST,
        user: process.env.MYSQL_USER,
        password: process.env.MYSQL_PASSWORD
    });
    await connection.promise().query(`CREATE DATABASE ${process.env.MYSQL_DATABASE}`);
};

var connection = mysql.createConnection({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
});

createTables();

function createTables() {
    connection.connect(function (err) {
        if (err) throw err;
        //create users table
        var createCustomersTableQuery = `CREATE TABLE IF NOT EXISTS customers (
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) PRIMARY KEY NOT NULL,
            phone VARCHAR(255) NOT NULL,
            cellphone VARCHAR(255) NOT NULL,
            city VARCHAR(255) NOT NULL,
            street VARCHAR(255) NOT NULL,
            building_number INT(10) NOT NULL,
            shopping_basket_number INT AUTO_INCREMENT UNIQUE KEY
                  )`;
        connection.query(createCustomersTableQuery, function (err, result) {
            if (err) throw err;
            console.log("Table customers created!");
        });
    })
}

