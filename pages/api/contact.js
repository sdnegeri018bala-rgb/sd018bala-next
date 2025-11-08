
import nodemailer from 'nodemailer';
export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).end();
  const { name, email, message } = req.body;
  if(!name || !email || !message) return res.status(400).json({error: 'Missing fields'});
  try{
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.CONTACT_TO,
      subject: `Contact form: ${name}`,
      text: `${message}\n\nFrom: ${name} <${email}>`
    });
    return res.status(200).json({ok: true});
  }catch(err){
    console.error(err);
    return res.status(500).json({error: 'Failed to send email'});
  }
}
