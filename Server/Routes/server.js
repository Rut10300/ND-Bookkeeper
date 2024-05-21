import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
dotenv.config({ path: "../.env" });
import customersRouter from './registeredCustomers.js'
import customersController from '../Controlles/registeredCustomersController.js'
import passwordsController from '../Controlles/PasswordsController.js'
import newCustomersController from '../Controlles/newCustomersController.js'
const host = process.env.MYSQL_HOST;
const port = process.env.PORT;
import bodyParser from 'body-parser';
const server = express();
server.use(cors());
server.use(bodyParser.json())
server.use('/customers', customersRouter);
server.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const resultGetCustomerByEmail = await customersController.getCustomerByEmail(email);
        if (resultGetCustomerByEmail.hasError||resultGetCustomerByEmail.data==null) {
            res.status(404).send('Error');
        }
        console.log(resultGetCustomerByEmail.data);
        const checkPassword = await passwordsController.checkPassword(resultGetCustomerByEmail.data[0].id, password);
        if (checkPassword.data[0]==null) {
            return res.status(404).send("Incorrect username or password");
        }
        return res.status(200).json(resultGetCustomerByEmail.data); // OK status with user data
    } catch (err) {
        return res.status(500).send("An error occurred. Please try again later"); // Internal Server Error status
    }
});

server.post('/signup',async (req, res) => {
    const email = req.body;
    const resultGetNewCustomer= await newCustomersController.getNewCustomerByEmail(email);
    console.log(resultGetNewCustomer.data);
    
})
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