const citaService = require("../services/cita.service");
const menuService = require("../services/menu.service");

exports.handleWebhook = async (req, res) => {

  const msg = req.body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
  const profile = req.body?.entry?.[0]?.changes?.[0]?.value?.contacts?.[0];
  if (!msg) return res.sendStatus(200);
  try {
    if (msg.type === "button") {
      await menuService.handleButton(msg,profile.profile.name);
    }

    if (msg.type === "text") {
      await menuService.handleMsg(msg,profile.profile.name);
    }

  } catch (error) {
    console.error("Error webhook:", error.message);
  }
  return res.sendStatus(200);
};
//asas