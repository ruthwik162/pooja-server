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

  const createEmailTemplate = (isAdmin) => {
    const subject = isAdmin ? 'New Contact Submission' : 'Thank You for Contacting Me';

    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>${subject}</title>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
      <style>
        /* Reset and basics */
        body, html {
          margin: 0; padding: 0; height: 100%;
          font-family: 'Poppins', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          background-color: #f5f5f7;
          color: #1d1d1f;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        .container {
          max-width: 650px;
          margin: 40px auto;
          background: linear-gradient(135deg, #ffffff 0%, #fafafa 100%);
          border-radius: 24px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.03);
          padding: 0;
          overflow: hidden;
        }
        .header {
          background: linear-gradient(135deg, #000000 0%, #2c2c2c 100%);
          padding: 32px 40px;
          color: white;
          text-align: center;
        }
        .header h1 {
          font-weight: 600;
          font-size: 28px;
          margin: 0;
          letter-spacing: -0.5px;
        }
        .content {
          padding: 40px;
        }
        h2 {
          font-weight: 600;
          font-size: 24px;
          margin-bottom: 24px;
          color: #000;
          letter-spacing: -0.5px;
        }
        p {
          font-size: 16px;
          line-height: 1.6;
          margin-bottom: 24px;
          color: #3c3c4399;
          font-weight: 400;
        }
        .info-card {
          background: #f8f9fa;
          border-radius: 16px;
          padding: 24px;
          margin-bottom: 32px;
          border: 1px solid #e9ecef;
        }
        .info-row {
          display: flex;
          margin-bottom: 16px;
          align-items: flex-start;
        }
        .info-row:last-child {
          margin-bottom: 0;
        }
        .info-label {
          font-weight: 500;
          color: #6c757d;
          width: 80px;
          flex-shrink: 0;
          font-size: 14px;
          letter-spacing: 0.02em;
        }
        .info-value {
          font-size: 16px;
          font-weight: 400;
          color: #1d1d1f;
          flex: 1;
        }
        .message-box {
          background: #f8f9fa;
          border-radius: 16px;
          padding: 24px;
          font-size: 16px;
          color: #1d1d1f;
          line-height: 1.6;
          white-space: pre-wrap;
          margin-bottom: 32px;
          border: 1px solid #e9ecef;
          font-weight: 400;
        }
        .button-container {
          text-align: center;
          margin: 32px 0;
        }
        a.button {
          display: inline-block;
          padding: 16px 32px;
          background: linear-gradient(135deg, #0071e3 0%, #0056b3 100%);
          color: #fff !important;
          text-decoration: none;
          border-radius: 12px;
          font-weight: 600;
          font-size: 16px;
          letter-spacing: 0.02em;
          transition: all 0.2s ease;
          box-shadow: 0 4px 12px rgba(0, 113, 227, 0.25);
        }
        a.button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(0, 113, 227, 0.35);
        }
        .footer {
          font-size: 13px;
          color: #86868b;
          text-align: center;
          margin-top: 48px;
          line-height: 1.4;
          padding: 24px 40px;
          background-color: #f8f9fa;
          border-top: 1px solid #e9ecef;
        }
        .signature {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 32px;
        }
        .avatar {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, #0071e3 0%, #0056b3 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          font-size: 24px;
          margin-right: 16px;
        }
        .signature-text {
          text-align: left;
        }
        .signature-name {
          font-weight: 600;
          font-size: 18px;
          color: #1d1d1f;
          margin-bottom: 4px;
        }
        .contact-email {
          font-weight: 400;
          font-size: 14px;
          color: #3c3c4399;
        }
        .divider {
          height: 1px;
          background: linear-gradient(to right, transparent 0%, #e9ecef 20%, #e9ecef 80%, transparent 100%);
          margin: 32px 0;
        }
        .highlight {
          background: linear-gradient(120deg, rgba(0, 113, 227, 0.1) 0%, rgba(0, 113, 227, 0) 100%);
          padding: 2px 4px;
          border-radius: 4px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>${isAdmin ? 'New Contact Form Submission' : 'Thank You for Reaching Out'}</h1>
        </div>
        
        <div class="content">
          ${
            isAdmin
              ? `
              <h2>You have a new message from your website</h2>
              <p>Someone has filled out your contact form. Here are the details:</p>
              
              <div class="info-card">
                <div class="info-row">
                  <div class="info-label">Name</div>
                  <div class="info-value">${name}</div>
                </div>
                <div class="info-row">
                  <div class="info-label">Email</div>
                  <div class="info-value"><a href="mailto:${email}">${email}</a></div>
                </div>
              </div>
              
              <h2>Message</h2>
              <div class="message-box">${message}</div>
              
              <div class="button-container">
                <a href="mailto:${email}" class="button">Reply to ${name}</a>
              </div>
              `
              : `
              <h2>Hi <span class="highlight">${name}</span>,</h2>
              <p>Thank you for getting in touch! I've received your message and will review it shortly. I typically respond within 24-48 hours.</p>
              
              <div class="divider"></div>
              
              <p>For your reference, here's what you sent:</p>
              
              <div class="info-card">
                <div class="info-row">
                  <div class="info-label">Name</div>
                  <div class="info-value">${name}</div>
                </div>
                <div class="info-row">
                  <div class="info-label">Email</div>
                  <div class="info-value">${email}</div>
                </div>
                <div class="info-row">
                  <div class="info-label">Message</div>
                  <div class="info-value" style="white-space: pre-wrap">${message}</div>
                </div>
              </div>
              
              <div class="button-container">
                <a href="mailto:poojameda747@gmail.com" class="button">Reply to this Message</a>
              </div>
              
              <div class="signature">
                <div class="avatar">PM</div>
                <div class="signature-text">
                  <div class="signature-name">Pooja Meda</div>
                  <div class="contact-email">poojameda747@gmail.com</div>
                </div>
              </div>
              `
          }
        </div>
        
        <div class="footer">
          ${isAdmin 
            ? 'Message received via your website contact form.' 
            : 'This is an automated response from my website. Please do not reply to this email.'}
        </div>
      </div>
    </body>
    </html>
    `;
  };

  const adminMailOptions = {
    from: `"Website Contact" <${process.env.EMAIL_USER}>`,
    to: ['poojameda747@gmail.com'],
    subject: `New Contact: ${name} - ${email}`,
    html: createEmailTemplate(true),
  };

  const userMailOptions = {
    from: `"Pooja Meda" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `Thanks for contacting me, ${name}!`,
    html: createEmailTemplate(false),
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