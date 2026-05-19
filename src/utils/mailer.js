// src/utils/mailer.js
const nodemailer = require('nodemailer');
const MailServiceModel = require('../models/mailService.model'); // Correct path to model
const dotenv = require('dotenv');

dotenv.config();

let transporter;
let mailServiceEmailAddress;

const initializeMailer = async () => {
    try {
        const credentials = await MailServiceModel.findOne(); // Assumes findOne gets the primary sending account

        if (!credentials || !credentials.Mail || !credentials.Password) {
            console.warn('🔶 Mail service credentials not found or incomplete in database (SaveChildren table). Email sending will be disabled.');
            transporter = null;
            mailServiceEmailAddress = null;
            return;
        }
        mailServiceEmailAddress = credentials.Mail;

        // Use MAIL_HOST, MAIL_PORT, MAIL_SECURE from .env if set, otherwise use common defaults
        const mailHost = process.env.MAIL_HOST || 'smtp.gmail.com'; // Default for Gmail
        const mailPort = parseInt(process.env.MAIL_PORT || '587', 10); // 587 for TLS, 465 for SSL
        const mailSecure = process.env.MAIL_SECURE !== undefined ? (process.env.MAIL_SECURE === 'true') : (mailPort === 465);


        transporter = nodemailer.createTransport({
            host: mailHost,
            port: mailPort,
            secure: mailSecure,
            auth: {
                user: credentials.Mail,    // Email from SaveChildren table
                pass: credentials.Password, // Actual password from SaveChildren table
            },
            // For local development with self-signed certs, you might need:
            // tls: { rejectUnauthorized: false }
        });

        // Verify connection configuration
        await transporter.verify();
        console.log(`📧 Nodemailer transporter configured for ${credentials.Mail} and verified successfully.`);

    } catch (error) {
        console.error('❌ Failed to initialize Nodemailer transporter:', error.message);
        transporter = null;
        mailServiceEmailAddress = null;
    }
};

const sendEmail = async ({ to, subject, text, html, attachments }) => {
    if (!transporter || !mailServiceEmailAddress) {
        console.error('Mail transporter not initialized. Cannot send email. Attempting re-initialization...');
        await initializeMailer(); // Attempt to re-initialize
        if (!transporter || !mailServiceEmailAddress) {
            return { success: false, message: 'Mail transporter could not be initialized.' };
        }
    }

    const mailOptions = {
        from: `"Chotto Showpno" <${mailServiceEmailAddress}>`, // Sender address
        to,         // string or array
        subject,
        text,       // plain text body
        html,       // html body
        attachments // optional array of attachment objects
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('📤 Message sent: %s', info.messageId);
        // For testing environments like Ethereal:
        // console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
        return { success: true, messageId: info.messageId, previewUrl: nodemailer.getTestMessageUrl(info) };
    } catch (error) {
        console.error('Error sending email:', error);
        return { success: false, message: `Error sending email: ${error.message}` };
    }
};

module.exports = {
    initializeMailer,
    sendEmail
};