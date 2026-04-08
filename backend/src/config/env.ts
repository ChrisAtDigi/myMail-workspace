import dotenv from "dotenv";
dotenv.config();

function require(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

export const env = {
  PORT: parseInt(process.env.PORT || "3001", 10),
  JWT_SECRET: require("JWT_SECRET"),
  FRONTEND_URL: require("FRONTEND_URL"),
  CHRIS_EMAIL: require("CHRIS_EMAIL"),
  CHRIS_PASSWORD: require("CHRIS_PASSWORD"),
  KIRSTIE_EMAIL: require("KIRSTIE_EMAIL"),
  KIRSTIE_PASSWORD: require("KIRSTIE_PASSWORD"),
  ZOHO_IMAP_HOST: require("ZOHO_IMAP_HOST"),
  ZOHO_IMAP_PORT: parseInt(require("ZOHO_IMAP_PORT"), 10),
  ZOHO_SMTP_HOST: require("ZOHO_SMTP_HOST"),
  ZOHO_SMTP_PORT: parseInt(require("ZOHO_SMTP_PORT"), 10),
};
