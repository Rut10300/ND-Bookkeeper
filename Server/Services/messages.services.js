import Service from "./service.js";
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config({ path: "../.env" });
import cron from 'node-cron';
import MessagesRepository from '../Repositories/messages.repository.js'
class MessagesService extends Service {
    constructor(repository) {
        super(repository);
    }
    async getAllUnreadMessagesFromTheLastDay() {
        try {
            return  this.repository.getAllUnreadMessagesFromTheLastDay();
        }
        catch (err) {
            console.log(err);
        }
    }

    // async create(data) {
    //     const transporter = nodemailer.createTransport({
    //         service: 'gmail',
    //         auth: {
    //             user: 'mazaltovchagit16@gmail.com',
    //             pass: 'bysr woai nxmd jtti'
    //         }
    //     });

    //     const mailOptions = {
    //         from: 'mazaltovchagit16@gmail.com',
    //         to: "chagit644@gmail.com",
    //         subject: `${data.from_name} - שלח/ה לך הודעה דרך אתר האינטרנט שלך`,
    //         html: `
    //     <div style="text-align: center;">
    //         <div style="background-color: lightBlue; display: inline-block; padding: 10px;">
    //             <p style="font-size: 16px; color: black;">${data.body}<br/>${data.from_email}</p>
    //         </div>
    //     </div>
    //     `
    //     };
    //     await transporter.sendMail(mailOptions)
    //     try {
    //         const res = await MessagesRepository.create(data);
    //         return res;
    //     }
    //     catch (error) {
    //         console.log(error);
    //     }


    //     ;



    // }
}

// הגדרות דואר אלקטרוני
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'mazaltovchagit16@gmail.com',
        pass: 'bysr woai nxmd jtti'
    }
});


// פונקציה לשליחת דואר אלקטרוני
async function sendEmail(data) {
    console.log(process.env.MANAGER_EMAIL);
    const mailOptions = {
        from: 'mazaltovchagit16@gmail.com',
        to: process.env.MANAGER_EMAIL,
        subject: ` נשלחה לך הודעה דרך אתר האינטרנט שלך`,
        html: `
      <div style="text-align: center;">
        <div style="background-color: lightBlue; display: inline-block; padding: 10px;">
          <p style="font-size: 16px; color: black;">${data.body}</p>
        </div>
      </div>
    `
    };

    await transporter.sendMail(mailOptions);
}

// הגדרת משימת Cron
cron.schedule('25 00 * * *', async () => {
    // דוגמה נתונים
    const messages = await MessagesRepository.getAllUnreadMessagesFromTheLastDay();
    console.log(messages.data + 'massages');
    const data = {
        body: `  יש לך ${messages.data.length} הודעות חדשות <br/> :לקריאת ההודעות <br/> http://localhost:5173/home/login`
    };
    console.log("lp");
    // שליחת דואר אלקטרוני
    await sendEmail(data);
});
export default new MessagesService(MessagesRepository);