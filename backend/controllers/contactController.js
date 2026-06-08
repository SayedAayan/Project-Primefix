const transporter = require('../config/mailer');

/**
 * Controller to handle contact form submissions
 * Validates fields, formats the message, and sends the email via Nodemailer
 */
exports.sendContactInquiry = async (req, res) => {
  try {
    const { fullName, email, phone, serviceRequired, message } = req.body;

    // 1. Validation for Required Fields
    if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Full Name is required.'
      });
    }

    if (!email || typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Email Address is required.'
      });
    }

    // 2. Email Format Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid email address.'
      });
    }

    // 3. Message Validation (Empty Message Prevention)
    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Message is required and cannot be empty.'
      });
    }

    const formattedPhone = phone && phone.trim() ? phone.trim() : 'Not provided';
    const formattedService = serviceRequired && serviceRequired.trim() ? serviceRequired.trim() : 'Not provided';

    // 4. Construct Email according to the exact requested layout
    const mailOptions = {
      from: `"${fullName.trim()}" <${process.env.EMAIL_USER}>`, // Send from auth account to prevent SMTP rejections
      to: process.env.EMAIL_USER,                               // Deliver directly to the user's Gmail inbox
      replyTo: email.trim(),                                    // Enable direct reply to client's email
      subject: 'New Website Inquiry',
      text: `New Inquiry Received

Full Name:
${fullName.trim()}

Email:
${email.trim()}

Phone:
${formattedPhone}

Service Required:
${formattedService}

Message:
${message.trim()}
`
    };

    // 5. Send email via Nodemailer
    await transporter.sendMail(mailOptions);

    return res.status(200).json({
      success: true,
      message: 'Inquiry successfully sent!'
    });

  } catch (error) {
    console.error('Mailer Controller Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to send enquiry. Please check your credentials or try again later.',
      debugError: error.message,
      debugStack: error.stack
    });
  }
};
