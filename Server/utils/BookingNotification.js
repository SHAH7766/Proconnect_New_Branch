import { getDefaultFromAddress, sendMail } from "./Mailer.js";

export const sendBookingNotification = async (providerEmail, bookingDetails) => {
  try {
    const response = await sendMail({
      from: getDefaultFromAddress("ProConnect Requests"),
      to: providerEmail,
      subject: `New ${bookingDetails.serviceCategory} request on ProConnect`,
      html: `
        <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:32px;">
          <div style="max-width:620px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,0.08);">
            <div style="background:#4f46e5;padding:22px;color:#ffffff;">
              <h2 style="margin:0;">New Service Request</h2>
            </div>
            <div style="padding:28px;color:#111827;">
              <p style="font-size:15px;line-height:1.6;">A customer has sent you a new request on ProConnect.</p>
              <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:16px;margin:18px 0;">
                <p><strong>Customer:</strong> ${bookingDetails.customerName}</p>
                <p><strong>Service:</strong> ${bookingDetails.serviceCategory}</p>
                <p><strong>Scheduled date:</strong> ${bookingDetails.scheduledDate}</p>
                <p><strong>Charges:</strong> Rs. ${bookingDetails.charges || 0}</p>
                <p><strong>Description:</strong> ${bookingDetails.description || "No description provided"}</p>
              </div>
              <p style="font-size:14px;color:#4b5563;">Log in to ProConnect and open your profile dashboard to accept the request.</p>
            </div>
            <div style="background:#f3f4f6;text-align:center;padding:14px;font-size:12px;color:#6b7280;">
              &copy; ${new Date().getFullYear()} ProConnect
            </div>
          </div>
        </div>
      `,
    });

    console.log("Provider booking notification sent:", response?.messageId);
    return response;
  } catch (error) {
    console.error("Booking Notification Error:", error.message);
    return null;
  }
};

export const sendCustomerBookingNotification = async (customerEmail, bookingDetails) => {
  try {
    if (!customerEmail) return null;
    const response = await sendMail({
      from: getDefaultFromAddress("ProConnect Requests"),
      to: customerEmail,
      subject: `Booking requested for ${bookingDetails.serviceCategory}`,
      html: `
        <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:32px;">
          <div style="max-width:620px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,0.08);">
            <div style="background:#4f46e5;padding:22px;color:#ffffff;">
              <h2 style="margin:0;">Booking Requested Successfully</h2>
            </div>
            <div style="padding:28px;color:#111827;">
              <p style="font-size:15px;line-height:1.6;">Hi ${bookingDetails.customerName},</p>
              <p style="font-size:15px;line-height:1.6;">Your service request has been sent to the provider successfully.</p>
              <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:16px;margin:18px 0;">
                <p><strong>Provider:</strong> ${bookingDetails.providerName}</p>
                <p><strong>Service:</strong> ${bookingDetails.serviceCategory}</p>
                <p><strong>Scheduled date:</strong> ${bookingDetails.scheduledDate}</p>
                <p><strong>Estimated Charges:</strong> Rs. ${bookingDetails.charges || 0}</p>
              </div>
              <p style="font-size:14px;color:#4b5563;">You will be notified once the provider accepts your request. You can track this in My Bookings.</p>
            </div>
            <div style="background:#f3f4f6;text-align:center;padding:14px;font-size:12px;color:#6b7280;">
              &copy; ${new Date().getFullYear()} ProConnect
            </div>
          </div>
        </div>
      `,
    });

    console.log("Customer booking notification sent:", response?.messageId);
    return response;
  } catch (error) {
    console.error("Customer Booking Notification Error:", error.message);
    return null;
  }
};

export const sendPaymentReceivedNotification = async (providerEmail, bookingDetails) => {
  try {
    if (!providerEmail) return null;
    const response = await sendMail({
      from: getDefaultFromAddress("ProConnect Payments"),
      to: providerEmail,
      subject: `Payment received for ${bookingDetails.serviceCategory}`,
      html: `
        <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:32px;">
          <div style="max-width:620px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,0.08);">
            <div style="background:#10b981;padding:22px;color:#ffffff;">
              <h2 style="margin:0;">Payment Secured</h2>
            </div>
            <div style="padding:28px;color:#111827;">
              <p style="font-size:15px;line-height:1.6;">Great news! The customer has securely paid for the upcoming service.</p>
              <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:16px;margin:18px 0;">
                <p><strong>Customer:</strong> ${bookingDetails.customerName}</p>
                <p><strong>Service:</strong> ${bookingDetails.serviceCategory}</p>
                <p><strong>Amount Paid:</strong> Rs. ${bookingDetails.charges || 0}</p>
              </div>
              <p style="font-size:14px;color:#4b5563;">You can now start the work from your dashboard. Make sure to submit a photo once the work is completed so the funds can be released to your account.</p>
            </div>
            <div style="background:#f3f4f6;text-align:center;padding:14px;font-size:12px;color:#6b7280;">
              &copy; ${new Date().getFullYear()} ProConnect
            </div>
          </div>
        </div>
      `,
    });

    console.log("Payment notification sent to provider:", response?.messageId);
    return response;
  } catch (error) {
    console.error("Payment Notification Error:", error.message);
    return null;
  }
};

export const sendWorkCompletedNotification = async (customerEmail, bookingDetails) => {
  try {
    if (!customerEmail) return null;
    const response = await sendMail({
      from: getDefaultFromAddress("ProConnect Services"),
      to: customerEmail,
      subject: `Work Completed: ${bookingDetails.serviceCategory}`,
      html: `
        <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:32px;">
          <div style="max-width:620px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,0.08);">
            <div style="background:#3b82f6;padding:22px;color:#ffffff;">
              <h2 style="margin:0;">Service Completed</h2>
            </div>
            <div style="padding:28px;color:#111827;">
              <p style="font-size:15px;line-height:1.6;">Hi ${bookingDetails.customerName},</p>
              <p style="font-size:15px;line-height:1.6;">The provider has marked the service as completed and uploaded a completion proof.</p>
              <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:16px;margin:18px 0;">
                <p><strong>Provider:</strong> ${bookingDetails.providerName}</p>
                <p><strong>Service:</strong> ${bookingDetails.serviceCategory}</p>
              </div>
              <p style="font-size:14px;color:#4b5563;">Please log in to your ProConnect account, verify the completed work, and confirm it so we can release the payment to the provider.</p>
            </div>
            <div style="background:#f3f4f6;text-align:center;padding:14px;font-size:12px;color:#6b7280;">
              &copy; ${new Date().getFullYear()} ProConnect
            </div>
          </div>
        </div>
      `,
    });

    console.log("Work completed notification sent to customer:", response?.messageId);
    return response;
  } catch (error) {
    console.error("Work Completed Notification Error:", error.message);
    return null;
  }
};

export const sendBookingAcceptedNotification = async (customerEmail, providerEmail, bookingDetails) => {
  try {
    const emailPromises = [];

    if (customerEmail) {
      emailPromises.push(
        sendMail({
          from: getDefaultFromAddress("ProConnect Bookings"),
          to: customerEmail,
          subject: `Booking Accepted: ${bookingDetails.serviceCategory}`,
          html: `
            <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:32px;">
              <div style="max-width:620px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,0.08);">
                <div style="background:#4f46e5;padding:22px;color:#ffffff;">
                  <h2 style="margin:0;">Booking Accepted</h2>
                </div>
                <div style="padding:28px;color:#111827;">
                  <p style="font-size:15px;line-height:1.6;">Hi ${bookingDetails.customerName},</p>
                  <p style="font-size:15px;line-height:1.6;">The booking has been successfully accepted.</p>
                  <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:16px;margin:18px 0;">
                    <p><strong>Provider:</strong> ${bookingDetails.providerName}</p>
                    <p><strong>Service:</strong> ${bookingDetails.serviceCategory}</p>
                    <p><strong>Agreed Price:</strong> Rs. ${bookingDetails.charges || 0}</p>
                  </div>
                  <p style="font-size:14px;color:#4b5563;">Please secure your payment to proceed with the service.</p>
                </div>
                <div style="background:#f3f4f6;text-align:center;padding:14px;font-size:12px;color:#6b7280;">
                  &copy; ${new Date().getFullYear()} ProConnect
                </div>
              </div>
            </div>
          `,
        })
      );
    }

    if (providerEmail) {
      emailPromises.push(
        sendMail({
          from: getDefaultFromAddress("ProConnect Bookings"),
          to: providerEmail,
          subject: `Booking Confirmed: ${bookingDetails.serviceCategory}`,
          html: `
            <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:32px;">
              <div style="max-width:620px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,0.08);">
                <div style="background:#4f46e5;padding:22px;color:#ffffff;">
                  <h2 style="margin:0;">Booking Accepted & Confirmed</h2>
                </div>
                <div style="padding:28px;color:#111827;">
                  <p style="font-size:15px;line-height:1.6;">Hi ${bookingDetails.providerName},</p>
                  <p style="font-size:15px;line-height:1.6;">Your booking with ${bookingDetails.customerName} has been accepted and confirmed.</p>
                  <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:16px;margin:18px 0;">
                    <p><strong>Customer:</strong> ${bookingDetails.customerName}</p>
                    <p><strong>Service:</strong> ${bookingDetails.serviceCategory}</p>
                    <p><strong>Agreed Price:</strong> Rs. ${bookingDetails.charges || 0}</p>
                  </div>
                  <p style="font-size:14px;color:#4b5563;">You will be notified once the customer completes the payment so you can start working.</p>
                </div>
                <div style="background:#f3f4f6;text-align:center;padding:14px;font-size:12px;color:#6b7280;">
                  &copy; ${new Date().getFullYear()} ProConnect
                </div>
              </div>
            </div>
          `,
        })
      );
    }

    const results = await Promise.all(emailPromises);
    console.log("Booking accepted notifications sent:", results.length);
    return results;
  } catch (error) {
    console.error("Booking Accepted Notification Error:", error.message);
    return null;
  }
};
