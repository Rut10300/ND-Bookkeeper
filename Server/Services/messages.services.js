import Service from "./service.js";
import nodemailer from 'nodemailer';

import MessagesRepository from '../Repositories/messages.repository.js'
class MessagesService extends Service {
    constructor(repository) {
        super(repository);
    }
    async create(data) {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: 'mazaltovchagit16@gmail.com',
                pass: 'bysr woai nxmd jtti'
            }
        });

        const mailOptions = {
            from: 'mazaltovchagit16@gmail.com',
            to: "chagit644@gmail.com",
            subject: `${data.from_name} - שלח/ה לך הודעה דרך אתר האינטרנט שלך`,
            html: `
        <div style="text-align: center;">
            <div style="background-color: lightBlue; display: inline-block; padding: 10px;">
                <p style="font-size: 16px; color: black;">${data.body}<br/>${data.from_email}</p>
            </div>
        </div>
        `
        };
        await transporter.sendMail(mailOptions)
        try {
            const res = await MessagesRepository.create(data);
            return res;
        }
        catch (error) {
            console.log(error);
        }


        ;



    }
}
export default new MessagesService();