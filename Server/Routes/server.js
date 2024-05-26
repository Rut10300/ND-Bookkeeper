import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
dotenv.config({ path: "../.env" });
 import registerCustomersRouter from './registeredCustomers.routes.js'
 import accountManagementRouter from './accountManagement.routes.js'
 import passwordsRouter from '../Routes/passwords.routes.js';

//import customersController from '../Controlles/registeredCustomersController.js'
// import passwordsController from '../Controlles/PasswordsController.js'
// import newCustomersController from '../Controlles/newCustomersController.js'
const host = process.env.MYSQL_HOST;
const port = process.env.PORT;
import bodyParser from 'body-parser';
const server = express();
server.use(cors());
server.use(bodyParser.json())
server.use("/api/customers",registerCustomersRouter);
server.use("/api/",accountManagementRouter);
server.use('/api/passwords',passwordsRouter);



// server.post('/signup', async (req, res) => {
//     const email = req.body.email;
//     const resultGetNewCustomer = await newCustomersController.getNewCustomerByEmail(email);
    
//     if (resultGetNewCustomer.hasError) {
//         res.status(404);
//     }
//     else {
//         await connectNewCustomer(resultGetNewCustomer.data[0].id,email);
//         res.status(200).send(resultGetNewCustomer);
//     };

// })
 server.use((cors({ origin:'http://localhost:5173'})));

server.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173'); // כתובת המקור של האפליקציה שלך
    res.setHeader('Access-Control-Allow-Methods', 'GET'); // שיטות HTTP מותרות (GET, POST, PUT, DELETE וכו')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization'); // כותרת HTTP מותרות    next();
 });
// server.get('/', (req, res) => {
//     res.send("hefllo")
// })

server.listen(port, host, () => {
    console.log(`listening to requests at http://localhost:8080`);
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
