import nodemailer from 'nodemailer';

// Create a transporter using Gmail (you can configure this for your email service)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER, // Your email address
    pass: process.env.EMAIL_PASS, // Your email password or app password
  },
});

export async function sendWelcomeEmail(email: string, fullName: string) {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER || 'noreply@iqmathtechnologies.com',
      to: email,
      subject: 'Welcome to IQMath Technologies! 🎉',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Welcome to IQMath Technologies</title>
          <style>
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              background-color: #f5f5f5;
              margin: 0;
              padding: 20px;
              color: #333;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              background-color: white;
              border-radius: 10px;
              overflow: hidden;
              box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            }
            .header {
              background: linear-gradient(135deg, #0b0b0c 0%, #1a1a2e 100%);
              color: white;
              padding: 30px;
              text-align: center;
            }
            .logo {
              font-size: 28px;
              font-weight: bold;
              margin-bottom: 10px;
            }
            .content {
              padding: 40px 30px;
            }
            .welcome-text {
              font-size: 24px;
              font-weight: 600;
              color: #0b0b0c;
              margin-bottom: 20px;
            }
            .message {
              font-size: 16px;
              line-height: 1.6;
              color: #666;
              margin-bottom: 30px;
            }
            .features {
              background-color: #f8f9fa;
              border-radius: 8px;
              padding: 25px;
              margin: 30px 0;
            }
            .feature-item {
              display: flex;
              align-items: center;
              margin-bottom: 15px;
            }
            .feature-icon {
              font-size: 24px;
              margin-right: 15px;
            }
            .cta-button {
              display: inline-block;
              background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
              color: white;
              padding: 15px 30px;
              text-decoration: none;
              border-radius: 8px;
              font-weight: 600;
              margin: 20px 0;
              transition: transform 0.2s;
            }
            .cta-button:hover {
              transform: translateY(-2px);
            }
            .footer {
              background-color: #f8f9fa;
              padding: 30px;
              text-align: center;
              border-top: 1px solid #e9ecef;
            }
            .social-links {
              margin: 20px 0;
            }
            .social-link {
              display: inline-block;
              margin: 0 10px;
              color: #6c757d;
              text-decoration: none;
            }
            .contact-info {
              font-size: 14px;
              color: #6c757d;
              margin-top: 20px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="logo">📊 IQMath Technologies</div>
              <p>Empowering the Next Generation of Data Professionals</p>
            </div>
            
            <div class="content">
              <h1 class="welcome-text">Welcome to IQMath Technologies, ${fullName}! 🎉</h1>
              
              <p class="message">
                Thank you for joining our community of aspiring data professionals! We're thrilled to have you on board and excited to be part of your learning journey.
              </p>
              
              <p class="message">
                At IQMath Technologies, we're committed to helping you master the skills needed to excel in the data-driven world. Whether you're interested in Data Analytics, Business Analytics, Data Engineering, or Fullstack Development, we have the perfect program for you.
              </p>
              
              <div class="features">
                <h3 style="color: #0b0b0c; margin-bottom: 20px;">What You Can Expect:</h3>
                <div class="feature-item">
                  <span class="feature-icon">🎯</span>
                  <span>Industry-relevant curriculum designed by experts</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">👥</span>
                  <span>Personalized mentorship from experienced professionals</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">🚀</span>
                  <span>Hands-on projects and real-world case studies</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">💼</span>
                  <span>Comprehensive placement support and career guidance</span>
                </div>
              </div>
              
              <div style="text-align: center;">
                <a href="http://localhost:3000/login" class="cta-button">
                  Start Your Learning Journey
                </a>
              </div>
              
              <p class="message">
                Your account has been successfully created and you can now log in to access your personalized dashboard, explore our courses, and begin your transformation into a data professional.
              </p>
              
              <p class="message">
                If you have any questions or need assistance, our support team is here to help. Don't hesitate to reach out to us at any time.
              </p>
            </div>
            
            <div class="footer">
              <div class="social-links">
                <a href="https://www.youtube.com/@iqmathindia" class="social-link">📺 YouTube</a>
                <a href="https://www.linkedin.com/company/iqmath-technologies/" class="social-link">💼 LinkedIn</a>
                <a href="mailto:support@iqmathtechnologies.com" class="social-link">📧 Email</a>
              </div>
              
              <div class="contact-info">
                <p><strong>IQMath Technologies</strong></p>
                <p>📞 +91 XXXXX XXXXX | 📧 support@iqmathtechnologies.com</p>
                <p>📍 Chennai, India</p>
                <p style="margin-top: 15px;">
                  <small>© 2024 IQMath Technologies. All rights reserved.</small>
                </p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log('Welcome email sent successfully to:', email);
    return true;
  } catch (error) {
    console.error('Error sending welcome email:', error);
    return false;
  }
}

export async function sendContactNotification(formData: any) {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER || 'noreply@iqmathtechnologies.com',
      to: process.env.EMAIL_USER || 'admin@iqmathtechnologies.com',
      subject: 'New Contact Form Submission - IQMath Technologies',
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${formData.fullName}</p>
        <p><strong>Email:</strong> ${formData.email}</p>
        <p><strong>Phone:</strong> ${formData.phone}</p>
        <p><strong>Interested Course:</strong> ${formData.interestedCourse || 'Not specified'}</p>
        <p><strong>Message:</strong></p>
        <p>${formData.message}</p>
        <p><strong>Submitted on:</strong> ${new Date().toLocaleString()}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log('Contact notification sent successfully');
    return true;
  } catch (error) {
    console.error('Error sending contact notification:', error);
    return false;
  }
}
