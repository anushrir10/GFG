const nodemailer = require('nodemailer');

// Mock SMS Sender
const sendSMS = async (to, message) => {
    console.log(`[SMS] Sending to ${to}: ${message}`);
    // Simulate API call
    return true;
};

const sendEmail = async (options) => {
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        const mailOptions = {
            from: `"GFG Hub" <${process.env.EMAIL_USER}>`,
            to: options.email,
            subject: options.subject,
            html: options.message,
            attachments: options.attachments || []
        };

        await transporter.sendMail(mailOptions);
        console.log(`[Email] Sent to ${options.email}`);
    } catch (err) {
        console.error('[Email Error]', err);
        // Fallback: Log for demo if credentials missing
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
            console.log('--- EMAIL MOCK (Set EMAIL_USER/PASS in .env for actual delivery) ---');
            console.log(`To: ${options.email}`);
            console.log(`Subject: ${options.subject}`);
            console.log(`Body: ${options.message}`);
            console.log('-------------------------------------------------------------------');
        }
    }
};

module.exports = { sendSMS, sendEmail };
