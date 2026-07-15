import nodemailer from "nodemailer";

let transporter;

const getTransporter = () => {
  const emailUser = process.env.EMAIL_USER || process.env.APP_USERNAME || process.env.SMTP_USER;
  const emailPass = process.env.EMAIL_PASS || process.env.APP_PASSWORD || process.env.SMTP_PASS;

  if (!emailUser || !emailPass) {
    throw new Error("APP_USERNAME and APP_PASSWORD, or EMAIL_USER and EMAIL_PASS, are required for email sending.");
  }

  if (!transporter) {
    transporter = process.env.SMTP_HOST
      ? nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: process.env.SMTP_SECURE === "true" || Number(process.env.SMTP_PORT) === 465,
          auth: {
            user: emailUser,
            pass: emailPass,
          },
        })
      : nodemailer.createTransport({
          service: process.env.EMAIL_SERVICE || "gmail",
          auth: {
            user: emailUser,
            pass: emailPass,
          },
        });
  }

  return transporter;
};

export const getDefaultFromAddress = (label = "ProConnect Team") => {
  const fromAddress = process.env.EMAIL_FROM || process.env.EMAIL_USER || process.env.APP_USERNAME || process.env.SMTP_USER;
  return `${label} <${fromAddress}>`;
};

export const sendMail = async ({ from, to, subject, html, text }) => {
  return getTransporter().sendMail({
    from: from || getDefaultFromAddress(),
    to,
    subject,
    html,
    text,
  });
};
