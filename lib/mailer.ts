import nodemailer from 'nodemailer';

const emailUser = process.env.EMAIL_USER;
const emailPass = process.env.EMAIL_PASS;


const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: emailUser,
        pass: emailPass,
    },
});


export async function sendInquiryEmail(data: {
    name: string;
    email: string;
    company: string;
    summary: string;
}) {
    if (!emailUser || !emailPass) {
        throw new Error('Missing EMAIL_USER or EMAIL_PASS in .env');
    }

    await transporter.sendMail({
        from: `"Portfolio AI Assistant" <${emailUser}>`,
        to: emailUser, // Sends the email to your inbox
        replyTo: data.email, // Clicking "Reply" in Gmail replies straight to the HR!
        subject: `New Portfolio Inquiry from ${data.name} (${data.company})`,
        text: [
            `Name: ${data.name}`,
            `Email: ${data.email}`,
            `Company / Role: ${data.company}`,
            '',
            'Message / Inquiry:',
            data.summary,
        ].join('\n'),
    });
}