require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(morgan('combined'));

// Allow requests from both local dev frontend and production domain
app.use(cors({
  origin: [
    'http://localhost:5173', // your local frontend port
    'https://your-netlify-custom-domain.com' // your production frontend
  ],
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// MongoDB Connection (local)
mongoose.connect("mongodb://localhost:27017/form", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Enquiry Schema
const enquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  mobile: { type: String, required: true },
  email: { type: String },
  country: { type: String, required: true },
  message: { type: String },
  form_type: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
});

const Enquiry = mongoose.model('Enquiry', enquirySchema);

// Email Transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Function to send emails
const sendEmails = async (data) => {
  const { name, mobile, email, country, message, form_type } = data;
  const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  // User email
  const userMailOptions = {
    from: process.env.EMAIL_USER,
    to: email || `${name}@temp.com`,
    subject: `Thank You, ${name}! - Doctor4Sure Enquiry Confirmation`,
    html: `
      <h2>Hello ${name},</h2>
      <p>Thanks for reaching out! We've received your enquiry about MBBS in ${country}.</p>
      <ul>
        <li>Name: ${name}</li>
        <li>Mobile: ${mobile}</li>
        <li>Country: ${country}</li>
        <li>Message: ${message || 'N/A'}</li>
      </ul>
      <p>Our team will contact you soon.</p>
      <p>Submitted on: ${timestamp} | Form: ${form_type}</p>
    `
  };

  // Admin email
  const adminMailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.ADMIN_EMAIL,
    subject: `New Enquiry from ${name} - ${form_type}`,
    html: `
      <h2>New Enquiry Alert!</h2>
      <p>Form: ${form_type}</p>
      <ul>
        <li>Name: ${name}</li>
        <li>Mobile: ${mobile}</li>
        <li>Email: ${email || 'Not provided'}</li>
        <li>Country: ${country}</li>
        <li>Message: ${message || 'N/A'}</li>
      </ul>
      <p>Submitted on: ${timestamp}</p>
    `
  };

  try {
    if (email) await transporter.sendMail(userMailOptions); // send to user
    await transporter.sendMail(adminMailOptions); // send to admin
    console.log('✅ Emails sent successfully');
  } catch (err) {
    console.error('❌ Failed to send emails:', err);
    throw err;
  }
};

// API Endpoints
app.post('/api/submit-contact', async (req, res) => {
  try {
    const data = req.body;
    if (!data.name || !data.mobile || !data.country) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const enquiry = new Enquiry({ ...data, form_type: 'Main Contact Form' });
    await enquiry.save();

    await sendEmails(data);

    res.status(201).json({ message: 'Enquiry submitted successfully' });
  } catch (err) {
    console.error('Submit contact error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/submit-enquiry', async (req, res) => {
  try {
    const data = req.body;
    if (!data.name || !data.mobile || !data.country) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const enquiry = new Enquiry({ ...data, form_type: 'Popup Enquiry' });
    await enquiry.save();

    await sendEmails(data);

    res.status(201).json({ message: 'Enquiry submitted successfully' });
  } catch (err) {
    console.error('Submit enquiry error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  mongoose.connection.close(() => {
    console.log('MongoDB connection closed');
    process.exit(0);
  });
});
