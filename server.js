const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post('/contact', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

  // Unified email template for both admin and user
  const createEmailTemplate = (isAdmin) => {
    const isDarkTheme = !isAdmin;
    const backgroundColor = isDarkTheme ? '#000000' : '#ffffff';
    const textColor = isDarkTheme ? '#ffffff' : '#000000';
    const secondaryTextColor = isDarkTheme ? '#b3b3b3' : '#515154';
    const headerBg = isDarkTheme ? '#e50914' : 'linear-gradient(135deg, #0071e3 0%, #004e9c 100%)';
    const messageBg = isDarkTheme ? 'rgba(229, 9, 20, 0.1)' : '#f5f5f7';
    const footerBg = isDarkTheme ? '#141414' : '#f5f5f7';
    const footerText = isDarkTheme ? '#808080' : '#86868b';
    const dividerColor = isDarkTheme ? '#333333' : '#d2d2d7';
    const accentColor = isDarkTheme ? '#e50914' : '#0071e3';
    const quoteBorder = isDarkTheme ? '#e50914' : '#0071e3';
    const quoteBg = isDarkTheme ? 'rgba(229, 9, 20, 0.05)' : 'rgba(0, 113, 227, 0.05)';

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${isAdmin ? 'New Contact Submission' : 'Thank You for Contacting Me'}</title>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          body {
            font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            background-color: ${backgroundColor};
            color: ${textColor};
            margin: 0;
            padding: 0;
            line-height: 1.5;
          }
          .container {
            max-width: 600px;
            margin: 20px auto;
            background: ${isDarkTheme ? 'linear-gradient(135deg, #141414 0%, #000000 100%)' : '#ffffff'};
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          }
          .header {
            background: ${headerBg};
            padding: 30px;
            text-align: center;
            color: #ffffff;
          }
          .header h1 {
            font-weight: 600;
            font-size: 28px;
            margin: 0;
            letter-spacing: -0.5px;
          }
          .content {
            padding: 30px;
          }
          .info-item {
            margin-bottom: 20px;
            display: flex;
          }
          .label {
            font-weight: 600;
            min-width: 80px;
            color: ${secondaryTextColor};
          }
          .value {
            font-weight: 500;
            color: ${textColor};
          }
          .message-container {
            background-color: ${messageBg};
            border-radius: 12px;
            padding: 20px;
            margin: 25px 0;
            border-left: ${isDarkTheme ? '4px solid #e50914' : 'none'};
          }
          .message-title {
            font-weight: 600;
            font-size: 18px;
            margin-bottom: 10px;
            color: ${textColor};
          }
          .message-content {
            white-space: pre-wrap;
            color: ${textColor};
            line-height: 1.6;
          }
          .footer {
            background-color: ${footerBg};
            padding: 20px 30px;
            text-align: center;
            font-size: 12px;
            color: ${footerText};
            border-top: ${isDarkTheme ? '1px solid #333333' : 'none'};
          }
          .divider {
            height: 1px;
            background-color: ${dividerColor};
            margin: 25px 0;
          }
          .title {
            font-weight: 600;
            font-size: 24px;
            margin-bottom: 20px;
            color: ${textColor};
          }
          .text {
            font-size: 16px;
            margin-bottom: 20px;
            line-height: 1.6;
            color: ${textColor};
          }
          .quote {
            font-style: italic;
            font-size: 16px;
            color: ${secondaryTextColor};
            margin: 30px 0;
            padding: 20px;
            border-left: 4px solid ${quoteBorder};
            background-color: ${quoteBg};
            border-radius: 4px;
          }
          .signature {
            margin-top: 30px;
          }
          .name {
            font-weight: 600;
            color: ${textColor};
            font-size: 18px;
          }
          .contact {
            color: ${secondaryTextColor};
            font-size: 14px;
          }
          .highlight {
            color: ${accentColor};
          }
          .button {
            display: inline-block;
            background-color: ${accentColor};
            color: #ffffff;
            padding: 12px 24px;
            text-decoration: none;
            border-radius: 4px;
            font-weight: 500;
            margin: 20px 0;
            border: none;
            cursor: pointer;
          }
          .button:hover {
            opacity: 0.9;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>${isAdmin ? 'New Contact Submission' : 'Thank You for Contacting Me'}</h1>
          </div>
          <div class="content">
            ${isAdmin ? `
              <div class="info-item">
                <span class="label">Name:</span>
                <span class="value">${name}</span>
              </div>
              <div class="info-item">
                <span class="label">Email:</span>
                <span class="value">${email}</span>
              </div>
              
              <div class="divider"></div>
              
              <div class="message-container">
                <div class="message-title">Message:</div>
                <div class="message-content">${message}</div>
              </div>
            ` : `
              <div class="title">Hello ${name},</div>
              <div class="text">
                Thank you for reaching out. I've received your message and will get back to you shortly.
              </div>
              
              <div class="quote">
                "Success in business is all about making human connections." — Richard Branson
              </div>
              
              <div style="text-align: center;">
                <a href="mailto:poojameda747@gmail.com" class="button">Reply to this message</a>
              </div>
              
              <div class="signature">
                <div class="name">Pooja Meda</div>
                <div class="contact">Email: <span class="highlight">poojameda747@gmail.com</span></div>
              </div>
            `}
          </div>
          <div class="footer">
            ${isAdmin ? 'Message received via your website contact form.' : 'This is an automated response from my website.'}
          </div>
        </div>
      </body>
      </html>
    `;
  };

  // Admin Email (to Pooja)
  const adminMailOptions = {
    from: `"Client Alert" <${process.env.EMAIL_USER}>`,
    to: ['poojameda747@gmail.com'],
    subject: `New Project Inquiry from ${name}`,
    html: createEmailTemplate(true),
    attachments: [
      {
        filename: 'email_image.png',
        path: './assets/email_image.png',
        cid: 'admin_image',
      },
    ],
  };

  // Auto-Reply to Client
  const userMailOptions = {
    from: `"Pooja Meda" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `We've received your message, ${name}`,
    html: createEmailTemplate(false),
    attachments: [
      {
        filename: 'email_image.png',
        path: './assets/email_image.png',
        cid: 'user_image',
      },
    ],
  };

  try {
    await transporter.sendMail(adminMailOptions);
    await transporter.sendMail(userMailOptions);
    return res.status(200).json({ success: true, message: 'Messages sent successfully!' });
  } catch (err) {
    console.error('Error sending email:', err);
    return res.status(500).json({ error: 'Failed to send email. Please try again later.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});