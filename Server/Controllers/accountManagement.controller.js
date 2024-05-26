import passwordsService from '../Services/passwords.services.js';
import registeredCustomersService from "../Services/registeredCustomers.service.js";
import newCustomersService from "../Services/newCustomers.services.js"
import nodemailer from 'nodemailer';
import bcrypt from 'bcrypt';

class accountManagementController {
    constructor(service) {
        this.service = service;
    }
    async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const resultGetCustomerByEmail = await registeredCustomersService.getByEmail(email);
            if (resultGetCustomerByEmail.hasError || resultGetCustomerByEmail.data == null) {
                return res.status(404).send('Error');
            }
            const checkPassword = await passwordsService.getById(resultGetCustomerByEmail.data[0].id);
            const a = await bcrypt.compare(password, checkPassword.data[0].password);
            if (!a || checkPassword.hasError) {
                return res.status(404).send("Incorrect username or password");
            }
            if (a) {
                return res.status(200).json(resultGetCustomerByEmail.data)
            }
        } catch (error) {
            return res.status(500).send("Error");
        }
    }
    async signup(req, res, next) {
        try {
            const email = req.body.email;
            const resultGetNewCustomer = await newCustomersService.getByEmail(email);

            if (resultGetNewCustomer.hasError) {
                res.status(404);
            }
            else {
                await connectNewCustomer(resultGetNewCustomer.data[0].id, email);
                res.status(200).send(resultGetNewCustomer);
            };
        }
        catch (error) {
            return res.status(500).send("Error");
        }
    }
    async newCustomerLogin(req, res, next) {
        try {
            const { email, password } = req.body;
            const resultCheckPassword = await newCustomersService.getByEmailAndPassword(email, password);
            if (resultCheckPassword.hasError || resultCheckPassword.data == null) {
                return res.status(404).send('Error');
            }
            if (resultCheckPassword.data[0] == null) {
                return res.status(404).send("Incorrect username or password");
            }
            const answer = checkTemporaryPasswordValidity(resultCheckPassword.data[0].paswword_creation_date)
            if (answer)
                return res.status(200).send(resultCheckPassword.data[0]); // OK status with user data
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
    var resultCreateNewCustomer = await newCustomersService.update(newCustomer);
    if (resultCreateNewCustomer.hasError) {
        console.log(resultCreateNewCustomer);
    }
    else {
        sendTemporaryPasswordToCustomerEmail(newCustomer);
    }
}
function getRandomPassword() {
    const characters = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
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
function checkTemporaryPasswordValidity(passwordCreationDate) {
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
async function verifyPasswordWithUserId(userId, enteredPassword, storedHashedPassword) {
    // Retrieve the stored hashed password from the database

    // Hash the entered password with the user ID
    const saltRounds = 10; // Adjust this value if necessary
    const combinedInput = enteredPassword + userId; // Concatenate password and user ID
    const enteredPasswordHash = await bcrypt.hash(combinedInput, saltRounds);
    console.log(storedHashedPassword);
    console.log(enteredPasswordHash);
    // Compare the hashes
    const isPasswordCorrect = await bcrypt.compare(storedHashedPassword, enteredPasswordHash);
    console.log(isPasswordCorrect);
    return isPasswordCorrect;
}
export default new accountManagementController();
