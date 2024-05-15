import dotenv from 'dotenv';
dotenv.config({ path: "../.env" });

export default async function connectToDB(){
    try {
        const connection =  mysql.createConnection({
            host: process.env.MYSQL_HOST,
            user: process.env.MYSQL_USER,
            password: process.env.MYSQL_PASSWORD
        });
        return connection;
      } catch (error) {
        console.error('Error connecting to MongoDB:', error);
      }
}
