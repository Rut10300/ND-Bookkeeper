import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
dotenv.config({ path: "../.env" });
import customersRouter from './customers.js'

const host = process.env.MYSQL_HOST;
const port = process.env.PORT;
const server = express();
server.use('/customers', customersRouter);

server.use((cors({ origin:'*'})));

server.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "http://localhost:5173");
    next();
  });

server.get('/', (req, res) => {
    res.send("hello")
})

server.listen(port, host, () => {
    console.log(`listening to requests at http://${host}:${port}`);
});



// const allowedOrigins = ['http://example.com', 'http://localhost:8080'];

// server.use(cors({
//     origin: function (origin, callback) {
//         console.log(origin);
//         if (allowedOrigins.includes(origin)) {
//             return callback(null, true);
//         } else {
//             return callback(new Error('The CORS policy for this site does not allow access from the specified origin.'), false);
//         }
//     }
// }));