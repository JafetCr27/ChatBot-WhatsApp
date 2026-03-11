require("dotenv").config();

if (!process.env.WHATSAPP_TOKEN) {
  throw new Error("WHATSAPP_TOKEN no definido");
}