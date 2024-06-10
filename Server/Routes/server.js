import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
dotenv.config({ path: "../.env" });
import RegisterCustomersRouter from './registeredCustomers.routes.js'
import AccountManagementRouter from './accountManagement.routes.js'
import PasswordsRouter from '../Routes/passwords.routes.js';
import FilesRouter from '../Routes/files.router.js'
import LinksRouter from '../Routes/links.routes.js'
import ArticlesRouter from '../Routes/articles.routes.js'
import NewCustomerRouter from '../Routes/temporaryPasswords.routes.js'
import SendedFilesRouter from '../Routes/sendedFiles.routes.js'
import MessagesRouter from '../Routes/messages.routes.js'
import nodemailer from 'nodemailer';
import cron from 'node-cron';
const host = process.env.MYSQL_HOST;
const port = process.env.PORT;
import bodyParser from 'body-parser';
const server = express();
server.use(cors());
server.use(bodyParser.json())
server.use(express.urlencoded({ extended: true }));

//routers:
server.use("/api/account_management", AccountManagementRouter);
server.use("/api/customers", RegisterCustomersRouter);
server.use('/api/temporary_passwords', NewCustomerRouter)
server.use('/api/passwords', PasswordsRouter);
server.use('/api/files', FilesRouter);
server.use('/api/links', LinksRouter);
server.use('/api/articles', ArticlesRouter);
server.use('/api/sended_files', SendedFilesRouter)
server.use('/api/messages', MessagesRouter)

server.use((cors({ origin: 'http://localhost:5173' })));

server.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173'); // כתובת המקור של האפליקציה שלך
    res.setHeader('Access-Control-Allow-Methods', 'GET'); // שיטות HTTP מותרות (GET, POST, PUT, DELETE וכו')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization'); // כותרת HTTP מותרות    next();
});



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
