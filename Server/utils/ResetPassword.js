import { getDefaultFromAddress, sendMail } from "./Mailer.js";

export const resetpassword = async (email, resetLink, details = {}) => {
  const {
    name = "Account holder",
    role = "account",
    requestedAt = new Date(),
  } = details;
  const requestedAtText = new Date(requestedAt).toLocaleString();
  const appUrl = (process.env.CLIENT_URL || "http://localhost:5173").split(",")[0].trim();

  try {
    const response = await sendMail({
      from: getDefaultFromAddress("ProConnect Security"),
      to: email,
      subject: "Reset your ProConnect password",
      html: `
        <div style="font-family: Arial, sans-serif; background:#f3f4f6; padding:32px;">
          <div style="max-width:620px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,0.08);">
            <div style="background:#4f46e5;padding:22px;color:#ffffff;">
              <h2 style="margin:0;">Password Reset Request</h2>
            </div>
            <div style="padding:28px;color:#111827;">
              <p>Hello ${name},</p>
              <p>We received a password reset request for your ${role} account on ${requestedAtText}.</p>
              <p>
                <a href="${resetLink}" style="display:inline-block;background:#4f46e5;color:#ffffff;text-decoration:none;padding:12px 18px;border-radius:8px;font-weight:700;">
                  Reset Password
                </a>
              </p>
              <p style="font-size:14px;color:#4b5563;">This link expires in 15 minutes.</p>
              <p style="font-size:14px;color:#4b5563;">If the button does not work, open this link: ${resetLink}</p>
              <p style="font-size:14px;color:#6b7280;">If you did not request this, you can ignore this email.</p>
            </div>
            <div style="background:#f3f4f6;text-align:center;padding:14px;font-size:12px;color:#6b7280;">
              <a href="${appUrl}" style="color:#4f46e5;text-decoration:none;">ProConnect</a>
            </div>
          </div>
        </div>
      `,
    });

    console.log("Password reset email sent:", response.messageId);
    return response;
  } catch (error) {
    console.error("Password Reset Email Error:", error.message);
    return null;
  }
};
