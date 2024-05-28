import PasswordsService from '../Services/passwords.services.js';
import RegisteredCustomersService from "../Services/registeredCustomers.service.js";
import NewCustomersService from "../Services/newCustomers.services.js"
import nodemailer from 'nodemailer';
import bcrypt from 'bcrypt';

class AccountManagementController {
    constructor(service) {
        this.service = service;
    }
    async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const resultGetCustomerByEmail = await RegisteredCustomersService.getByEmail(email);
            if (resultGetCustomerByEmail.hasError || resultGetCustomerByEmail.data == null) {
                return res.status(404).send('Error');
            }
            const getCustomerById = await PasswordsService.getById(resultGetCustomerByEmail.data[0].id);
            const isPasswordOk = await bcrypt.compare(password, getCustomerById.data[0].password);
            if (!isPasswordOk || getCustomerById.hasError) {
                return res.status(404).send("Incorrect username or password");
            }
            if (isPasswordOk) {
                return res.status(200).json(resultGetCustomerByEmail.data)
            }
        } catch (error) {
            return res.status(500).send("Error");
        }
    }
    async signup(req, res, next) {
        try {
            const email = req.body.email;
            const resultGetNewCustomer = await NewCustomersService.getByEmail(email);
            if (resultGetNewCustomer.hasError) {
                console.log("in 404");
                return res.status(404).end("no email");
            }
            else {
                await connectNewCustomer(resultGetNewCustomer.data[0].id, email);
                return res.status(200).send(resultGetNewCustomer);
            };
        }
        catch (error) {
            return res.status(500).send("Error");
        }
    }
    async newCustomerLogin(req, res, next) {
        try {
            const { email, password } = req.body;
            const resultCheckPassword = await NewCustomersService.getByEmailAndPassword(email, password);
            
            if (resultCheckPassword.hasError || resultCheckPassword.data == null) {
                return res.status(404).send('Error');
            }
            if (resultCheckPassword.data[0] == null) {
                return res.status(404).send("Incorrect username or password");
            }
            const answer =await checkTemporaryPasswordValidity(resultCheckPassword.data[0].paswword_creation_date)
            if (answer){
                console.log(resultCheckPassword.data[0]);
                return res.status(200).send(resultCheckPassword.data[0]);} // OK status with user data
            if (!answer) {
                return res.status(304).send('not valid');
            }
        } catch (err) {
            return res.status(500).send("An error occurred. Please try again later"); // Internal Server Error status
        }
    }
}
async function connectNewCustomer(id, email) {

    var newPassword = getRandomPassword();
    var passwordCreationTime = new Date();
    var newCustomer = {
        id: id,
        email: email,
        temporary_password: newPassword,
        paswword_creation_date: passwordCreationTime
    }
    var resultCreateNewCustomer = await NewCustomersService.update(newCustomer);
    if (resultCreateNewCustomer.hasError) {
        console.log(resultCreateNewCustomer);
    }
    else {
        sendTemporaryPasswordToCustomerEmail(newCustomer);
    }
}
function getRandomPassword() {
    const characters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let newPassword = '';

    for (let i = 0; i < 8; i++) {
        newPassword += characters[Math.floor(Math.random() * characters.length)];
    }
    return newPassword;
};

function sendTemporaryPasswordToCustomerEmail(newCustomer) {
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'mazaltovchagit16@gmail.com',
            pass: 'bysr woai nxmd jtti'
        }
    });

    const mailOptions = {
        from: 'mazaltovchagit16@gmail.com',
        to: newCustomer.email,
        subject: 'שלום וברכה',
        text: `${newCustomer.temporary_password}  -זוהי הסיסמא הזמנית שלך`
    };

    transporter.sendMail(mailOptions, function (error, info) {
        if (error) {
            console.log(error);
        }
    });

}
async function checkTemporaryPasswordValidity(passwordCreationDate) {

    // קבלת תאריך יצירת הסיסמה
    const passwordCreationDateUTC = new Date(passwordCreationDate);

    // חישוב זמן שחלף בדקות
    const timeElapsedInMinutes = Math.abs((Date.now() - passwordCreationDateUTC.getTime()) / 1000 / 60);
    // בדיקת תנאי
    if (timeElapsedInMinutes < 5) {
        return true; // הסיסמה עדיין תקפה
    } else {
        return false; // הסיסמה פגה
    }
}

export default new AccountManagementController();
