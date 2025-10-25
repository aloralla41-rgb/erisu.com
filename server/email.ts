import nodemailer from 'nodemailer';

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  message: string;
}

export async function sendContactEmail(formData: ContactFormData): Promise<void> {
  // Check if SMTP is configured
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    throw new Error('SMTP configuration is incomplete. Please configure SMTP_HOST, SMTP_USER, and SMTP_PASS environment variables.');
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_PORT === '465', // Use secure for port 465
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    tls: {
      // Allow self-signed certificates
      rejectUnauthorized: false,
    },
  });

  const optionalFields = [];
  if (formData.phone) optionalFields.push(`Phone: ${formData.phone}`);
  if (formData.company) optionalFields.push(`Company: ${formData.company}`);
  if (formData.service) optionalFields.push(`Service Interested In: ${formData.service}`);

  const emailHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
          .content { background: #f9fafb; padding: 20px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px; }
          .field { margin-bottom: 15px; }
          .field-label { font-weight: bold; color: #667eea; }
          .field-value { margin-top: 5px; padding: 10px; background: white; border-radius: 4px; border-left: 3px solid #667eea; }
          .footer { margin-top: 20px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center; font-size: 12px; color: #6b7280; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2 style="margin: 0;">New Contact Form Submission</h2>
            <p style="margin: 5px 0 0 0; opacity: 0.9;">From Erisu Website</p>
          </div>
          <div class="content">
            <div class="field">
              <div class="field-label">Name:</div>
              <div class="field-value">${formData.name}</div>
            </div>
            
            <div class="field">
              <div class="field-label">Email:</div>
              <div class="field-value"><a href="mailto:${formData.email}">${formData.email}</a></div>
            </div>
            
            ${optionalFields.length > 0 ? `
            <div class="field">
              <div class="field-label">Additional Information:</div>
              <div class="field-value">
                ${optionalFields.map(field => `<div>${field}</div>`).join('')}
              </div>
            </div>
            ` : ''}
            
            <div class="field">
              <div class="field-label">Message:</div>
              <div class="field-value" style="white-space: pre-wrap;">${formData.message}</div>
            </div>
            
            <div class="footer">
              <p>This email was sent from the contact form on your Erisu website.</p>
              <p>Submitted on ${new Date().toLocaleString('en-EE', { timeZone: 'Europe/Tallinn' })} (EET)</p>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;

  const emailText = `
New Contact Form Submission
---------------------------

Name: ${formData.name}
Email: ${formData.email}
${optionalFields.length > 0 ? '\n' + optionalFields.join('\n') + '\n' : ''}
Message:
${formData.message}

---------------------------
Submitted on ${new Date().toLocaleString('en-EE', { timeZone: 'Europe/Tallinn' })} (EET)
  `;

  const mailOptions = {
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: 'info@erisu.eu',
    subject: `New Contact Form Submission from ${formData.name}`,
    text: emailText,
    html: emailHtml,
    replyTo: formData.email,
  };

  await transporter.sendMail(mailOptions);
}

export async function verifyEmailConfig(): Promise<boolean> {
  try {
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.error('Email configuration error: Missing required environment variables');
      console.error('  Required: SMTP_HOST, SMTP_USER, SMTP_PASS');
      console.error('  Optional: SMTP_PORT (default: 587)');
      return false;
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_PORT === '465',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });
    
    await transporter.verify();
    return true;
  } catch (error) {
    console.error('Email configuration error:', error);
    console.error('  SMTP Host:', process.env.SMTP_HOST);
    console.error('  SMTP Port:', process.env.SMTP_PORT || '587');
    console.error('  SMTP User:', process.env.SMTP_USER ? '(configured)' : '(missing)');
    console.error('  SMTP Pass:', process.env.SMTP_PASS ? '(configured)' : '(missing)');
    return false;
  }
}
