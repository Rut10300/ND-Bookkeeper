import dotenv from 'dotenv';
import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
dotenv.config({ path: "../.env" });
 import registerCustomersRouter from './registeredCustomers.routes.js'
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

// server.post('/login', async (req, res) => {
//     try {
//         const { email, password } = req.body;
//         const resultGetCustomerByEmail = await customersController.getCustomerByEmail(email);
//         if (resultGetCustomerByEmail.hasError || resultGetCustomerByEmail.data == null) {
//             res.status(404).send('Error');
//         }
//         console.log(resultGetCustomerByEmail.data);
//         const checkPassword = await passwordsController.checkPassword(resultGetCustomerByEmail.data[0].id, password);
//         if (checkPassword.data[0] == null) {
//             return res.status(404).send("Incorrect username or password");
//         }
//         return res.status(200).json(resultGetCustomerByEmail.data); // OK status with user data
//     } catch (err) {
//         return res.status(500).send("An error occurred. Please try again later"); // Internal Server Error status
//     }
// });

// server.post('/new_customer_login', async (req, res) => {
//     try {
//         const { email, password } = req.body;
//         const resultCheckPassword = await newCustomersController.checkPassword(email,password);
//         if (resultCheckPassword.hasError || resultCheckPassword.data == null) {
//             return res.status(404).send('Error');
//         }
//         if (resultCheckPassword.data[0] == null) {
//             return res.status(404).send("Incorrect username or password");
//         }
//         return res.status(200).send(resultCheckPassword.data[0]); // OK status with user data
//     } catch (err) {
//         return res.status(500).send("An error occurred. Please try again later"); // Internal Server Error status
//     }
// });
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
 server.use((cors({ origin:'*'})));

// server.use((req, res, next) => {
//     res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173'); // כתובת המקור של האפליקציה שלך
//     res.setHeader('Access-Control-Allow-Methods', 'GET'); // שיטות HTTP מותרות (GET, POST, PUT, DELETE וכו')
//     res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization'); // כותרת HTTP מותרות    next();
// });
server.get('/', (req, res) => {
    res.send("hefllo")
})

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
// async function connectNewCustomer(id,email) {

//     var newPassword=getRandomPassword();
//     var passwordCreationTime =new Date();
//     var newCustomer = {
//         id: id,
//         email: email,
//         temporary_password:  newPassword,
//         paswword_creation_date: passwordCreationTime
//     }
//     var resultCreateNewCustomer = await newCustomersController.updateNewCustomer(newCustomer);
//     if (resultCreateNewCustomer.hasError) {
//         console.log(resultCreateNewCustomer);
//     }
//     else {
//         sendTemporaryPasswordToCustomerEmail(newCustomer);
//     }
// }
// function getRandomPassword() {
//     const characters = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
//     let newPassword = '';

//     for (let i = 0; i < 8; i++) {
//         newPassword += characters[Math.floor(Math.random() * characters.length)];
//     }
//     return newPassword;
// };

// function sendTemporaryPasswordToCustomerEmail(newCustomer) {
//     const transporter = nodemailer.createTransport({
//         service: 'gmail',
//         auth: {
//           user: 'mazaltovchagit16@gmail.com',
//           pass: 'bysr woai nxmd jtti'
//         }
//       });
    
//       const mailOptions = {
//         from: 'mazaltovchagit16@gmail.com',
//         to: newCustomer.email,
//         subject: 'שלום וברכהההה',
//         text:`${newCustomer.temporary_password} זוהי הסיסמא הזמנית שלך!`
//       };
    
//       transporter.sendMail(mailOptions, function(error, info){
//         if (error) {
//           console.log(error);
//         }
//       });

// }