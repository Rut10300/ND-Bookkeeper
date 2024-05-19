import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
dotenv.config({ path: "../.env" });
import customersRouter from './customers.js'

const host = process.env.MYSQL_HOST;
const port = process.env.PORT;
const server = express();
server.use(cors());

server.use('/customers', customersRouter);

// server.use((cors({ origin:'http://localhost:5173'})));



server.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173'); // כתובת המקור של האפליקציה שלך
    res.setHeader('Access-Control-Allow-Methods', 'GET'); // שיטות HTTP מותרות (GET, POST, PUT, DELETE וכו')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization'); // כותרת HTTP מותרות    next();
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