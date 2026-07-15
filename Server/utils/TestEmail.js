import "dotenv/config";
import { sendMail } from "./Mailer.js";

const to = process.argv[2] || process.env.APP_USERNAME || process.env.EMAIL_USER;

if (!to) {
  console.error("Please provide a recipient email: node utils/TestEmail.js you@example.com");
  process.exit(1);
}

try {
  const response = await sendMail({
    to,
    subject: "ProConnect email test",
    html: "<p>Nodemailer is working for ProConnect alerts.</p>",
  });

  console.log("Test email sent:", response.messageId);
} catch (error) {
  console.error("Test email failed:", error.message);
  process.exit(1);
}
