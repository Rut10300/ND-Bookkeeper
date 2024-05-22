import dotenv from 'dotenv';
import mysql from 'mysql2';
dotenv.config({ path: "../.env" });
import mysql2 from 'promise-mysql2'
async function Connect() {
  try {
    const connection = {
      host: process.env.MYSQL_HOST,
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      database: process.env.MYSQL_DATABASE
    };
    return mysql.createConnection(connection).promise();
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
}
async function prepareResult(hasError = true, affectedRows = 0, insertId = -1, data = null) {
  const resultdata = {
    hasError,
    affectedRows,
    insertId,
    data
  }
  return resultdata;
}

export { Connect, prepareResult };
