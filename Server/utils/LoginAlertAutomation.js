import { getDefaultFromAddress, sendMail } from "./Mailer.js";

export const sendLoginAlertAutomation = async (email, details = {}) => {
  const {
    name = "Account holder",
    role = "account",
    ipAddress = "Unknown",
    userAgent = "Unknown device",
    loginAt = new Date(),
  } = details;
  const loginAtText = new Date(loginAt).toLocaleString();
  const appUrl = (process.env.CLIENT_URL || "http://localhost:5173").split(",")[0].trim();

  try {
    const response = await sendMail({
      from: getDefaultFromAddress("ProConnect Security"),
      to: email,
      subject: "New login to your ProConnect account",
      html: `
        <div style="font-family: Arial, sans-serif; background:#f3f4f6; padding:32px;">
          <div style="max-width:620px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,0.08);">
            <div style="background:#111827;padding:22px;color:#ffffff;">
              <h2 style="margin:0;">New Login Alert</h2>
            </div>
            <div style="padding:28px;color:#111827;">
              <p>Hello ${name},</p>
              <p>Your ${role} account was just used to sign in.</p>
              <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:16px;margin:18px 0;">
                <p><strong>Time:</strong> ${loginAtText}</p>
                <p><strong>IP address:</strong> ${ipAddress}</p>
                <p><strong>Device:</strong> ${userAgent}</p>
              </div>
              <p style="font-size:14px;color:#6b7280;">If this was you, no action is needed. If it was not, reset your password immediately.</p>
            </div>
            <div style="background:#f3f4f6;text-align:center;padding:14px;font-size:12px;color:#6b7280;">
              <a href="${appUrl}" style="color:#4f46e5;text-decoration:none;">ProConnect</a>
            </div>
          </div>
        </div>
      `,
    });

    console.log("Login alert email sent:", response.messageId);
    return response;
  } catch (error) {
    console.error("Login Alert Email Error:", error.message);
    return null;
  }
};
