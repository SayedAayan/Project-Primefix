const nodemailer = require('nodemailer');

export default async function handler(req, res) {
  // Add CORS headers for Vercel
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  // Handle preflight request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const { fullName, email, phone, serviceRequired, message } = req.body;

    // 1. Validation for Required Fields
    if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
      return res.status(400).json({ success: false, error: 'Full Name is required.' });
    }

    if (!email || typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({ success: false, error: 'Email Address is required.' });
    }

    // 2. Email Format Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({ success: false, error: 'Please enter a valid email address.' });
    }

    // 3. Message Validation
    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ success: false, error: 'Message is required and cannot be empty.' });
    }

    const formattedPhone = phone && phone.trim() ? phone.trim() : 'Not provided';
    const formattedService = serviceRequired && serviceRequired.trim() ? serviceRequired.trim() : 'Not provided';

    // 4. Configure Nodemailer Transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    // 5. Construct Email
    const mailOptions = {
      from: `"${fullName.trim()}" <${process.env.EMAIL_USER}>`, 
      to: process.env.EMAIL_USER,                               
      replyTo: email.trim(),                                    
      subject: 'New Website Inquiry',
      text: `New Inquiry Received\n\nFull Name:\n${fullName.trim()}\n\nEmail:\n${email.trim()}\n\nPhone:\n${formattedPhone}\n\nService Required:\n${formattedService}\n\nMessage:\n${message.trim()}\n`
    };

    // 6. Send email
    await transporter.sendMail(mailOptions);

    return res.status(200).json({ success: true, message: 'Inquiry successfully sent!' });
  } catch (error) {
    console.error('Serverless Function Mailer Error:', error);
    return res.status(500).json({ success: false, error: 'Failed to send enquiry. Please check your credentials or try again later.' });
  }
}
