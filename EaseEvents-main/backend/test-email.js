const dotenv = require("dotenv");
dotenv.config();
const nodemailer = require("nodemailer");

console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log("EMAIL_PASS:", `"${process.env.EMAIL_PASS}"` );
console.log("EMAIL_PASS length:", process.env.EMAIL_PASS?.length);

async function testEmail() {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // send to yourself
      subject: "EaseEvents Test Email",
      text: "If you received this, email is working!",
    });
    console.log("✅ Email sent successfully!", info.response);
  } catch (error) {
    console.error("❌ Email failed:", error.message);
    if (error.responseCode === 534 || error.responseCode === 535) {
      console.log("\n--- TROUBLESHOOTING ---");
      console.log("1. Make sure 2-Step Verification is ON: https://myaccount.google.com/security");
      console.log("2. Generate App Password at: https://myaccount.google.com/apppasswords");
      console.log("3. The App Password should be 16 characters WITHOUT spaces");
      console.log("4. In .env, set EMAIL_PASS without any spaces, e.g.: EMAIL_PASS=dkvxeqidoyzoammf");
    }
  }
}

testEmail();
