import mysql from 'mysql2';
import dotenv from 'dotenv';
dotenv.config({ path: "../.env" });


if (true)
    createDb();

async function createDb() {
    console.log(process.env.MYSQL_DATABASE);
    const connection = mysql.createConnection({
        host: process.env.MYSQL_HOST,
        user: process.env.MYSQL_USER,
        password: process.env.MYSQL_PASSWORD
    });
    await connection.promise().query(`CREATE IF NOT EXIST DATABASE ${process.env.MYSQL_DATABASE}`);
};

// var connection = mysql.createConnection({
//     host: process.env.MYSQL_HOST,
//     user: process.env.MYSQL_USER,
//     password: process.env.MYSQL_PASSWORD,
//     database: process.env.MYSQL_DATABASE
// });

//createTables();

function createTables() {
    connection.connect(function (err) {
        if (err) throw err;
        //create users table
        var createCustomersTableQuery = `CREATE TABLE IF NOT EXISTS customers (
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
            entity_number VARCHAR(50) NOT NULL PRIMARY KEY
                  )`;
        connection.query(createCustomersTableQuery, function (err, result) {
            if (err) throw err;
            console.log("Table customers created!");
        });
    })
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