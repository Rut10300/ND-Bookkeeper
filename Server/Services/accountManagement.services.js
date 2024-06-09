import Service from "./service.js";
import RegisteredCustomersRepository from "../Repositories/registeredCustomers.repository.js";
import PasswordsRepository from "../Repositories/passwords.repository.js";
import TemporaryPasswordsRepository from "../Repositories/temporaryPasswords.repository.js";
import bcrypt from 'bcrypt';
import nodemailer from 'nodemailer';


class AccountManagementServices extends Service {
    constructor(repository) {
        super(repository);
    }
    async login(email, password) {
        console.log('services');
        const resultGetCustomerByEmail = await RegisteredCustomersRepository.getByEmail(email);
        if (resultGetCustomerByEmail.hasError || resultGetCustomerByEmail.data == null) {
            return '404';
        }
        const getCustomerById = await PasswordsRepository.getById(resultGetCustomerByEmail.data[0].id);
        console.log(getCustomerById.data[0].password);
        const isPasswordOk = await bcrypt.compare(password, getCustomerById.data[0].password);
        if (!isPasswordOk || getCustomerById.hasError) {
            console.log('failed to get customer');
            return '404';
        }
        if (isPasswordOk) {
            console.log('sesesesese');
            return resultGetCustomerByEmail.data;
        }
    }
    async signup(email) {
        const resultGetNewCustomer = await TemporaryPasswordsRepository.getByEmail(email);
        if (resultGetNewCustomer.hasError) {
            console.log("in 404");
            return '404'
        }
        else {
            await connectNewCustomer(resultGetNewCustomer.data[0].id, email);
            console.log('before send data');
            return resultGetNewCustomer.data;
        };
    }
 
    async forgotPassword(email) {
        const resultGetNewCustomer = await RegisteredCustomersRepository.getByEmail(email);
        if (resultGetNewCustomer.hasError) {
            console.log("in 404");
            return '404'
        }
        else {
            var newPassword = getRandomPassword();
            var passwordCreationTime = new Date();
            var customer = {
                email: email,
                temporary_password: newPassword,
                paswword_creation_date: passwordCreationTime
            }
            sendTemporaryPasswordToCustomerEmail(customer);
            const result = await TemporaryPasswordsRepository.create(customer);
            if (!result.hasError) {
                return result.insertId;
            }
        };
    }
    async checkTemporaryPassword(email, password) {
        const resultCheckPassword = await TemporaryPasswordsRepository.getByEmailAndPassword(email, password);
        if (resultCheckPassword.hasError || resultCheckPassword.data[0] === null) {
            console.log('404 error');
            return '404';
        }
        const answer = await checkTemporaryPasswordValidity(resultCheckPassword.data[0].paswword_creation_date)
        console.log(answer);
        if (answer) {
            return resultCheckPassword.data[0];
        } // OK status with user data
        if (!answer) {

            console.log(resultCheckPassword.data[0]);
            console.log(await resultCheckPassword.data[0].id);
            TemporaryPasswordsRepository.delete(resultCheckPassword.data[0].id)
            return '304';
        }
    }
    
}


async function connectNewCustomer(id, email) {
    console.log(id + email);
    var newPassword = getRandomPassword();
    console.log('new password: ' + newPassword);
    var passwordCreationTime = new Date();
    var newCustomer = {
        id: id,
        email: email,
        temporary_password: newPassword,
        paswword_creation_date: passwordCreationTime
    }
    var resultCreateNewCustomer = await TemporaryPasswordsRepository.update(newCustomer);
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
export default new AccountManagementServices();