import { sendMail, getDefaultFromAddress } from "./Mailer.js";

export const sendProviderActivationEmail = async (provider) => {
    try {
        const html = `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #457b9d;">Welcome to ProConnect, ${provider.name}!</h2>
            <p>Great news! Your provider account has been <strong>successfully activated</strong>.</p>
            <p>You can now log in to the ProConnect platform, set up your professional details, and start receiving service bookings.</p>
            <p>For your convenience, a sandbox bank account has been automatically generated for you to handle transactions.</p>
            <br>
            <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}/login" style="background-color: #e63946; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Log In Now</a>
            <br><br>
            <p>If you have any questions, feel free to reach out to our support team.</p>
            <p>Best regards,<br>The ProConnect Team</p>
        </div>
        `;

        await sendMail({
            from: getDefaultFromAddress(),
            to: provider.email,
            subject: "Your ProConnect Provider Account is Active!",
            html: html,
            text: `Hello ${provider.name},\n\nGreat news! Your provider account has been successfully activated.\nYou can now log in and start receiving bookings.`
        });
        console.log(`Activation email sent to ${provider.email}`);
    } catch (error) {
        console.error("Failed to send provider activation email:", error.message);
    }
};
