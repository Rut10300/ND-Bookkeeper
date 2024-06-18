import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import registerCustomersRouter from './registeredCustomers.routes.js'
import accountManagementRouter from './accountManagement.routes.js'
import passwordsRouter from '../Routes/passwords.routes.js';
import filesRouter from '../Routes/files.router.js'
import linksRouter from '../Routes/links.routes.js'
import articlesRouter from '../Routes/articles.routes.js'
import temporaryPasswordsRouter from '../Routes/temporaryPasswords.routes.js'
import sendedFilesRouter from '../Routes/sendedFiles.routes.js'
import messagesRouter from '../Routes/messages.routes.js'
dotenv.config({ path: "../.env" });
import bodyParser from 'body-parser';
const host = process.env.MYSQL_HOST;
const port = process.env.PORT;
const server = express();
server.use((cors({ origin: 'http://localhost:5173' })));
server.use(bodyParser.json())
server.use(express.urlencoded({ extended: true }));

//routers:
server.use("/api/account_management", accountManagementRouter);
server.use("/api/customers", registerCustomersRouter);
server.use('/api/temporary_passwords', temporaryPasswordsRouter)
server.use('/api/passwords', passwordsRouter);
server.use('/api/files', filesRouter);
server.use('/api/links', linksRouter);
server.use('/api/articles', articlesRouter);
server.use('/api/sended_files', sendedFilesRouter)
server.use('/api/messages', messagesRouter)
//

    
server.listen(port, host, () => {
    console.log(`listening to requests at http://localhost:8080`);
});
