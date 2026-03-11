const estadoService = require("./estado.service");
const whatsappService = require("./whatsapp.service");  
const { validarFecha } = require("../utils/date.validator");

const HORAS_DISPONIBLES = ["09:00", "10:00", "11:00", "14:00", "15:00"];

exports.handleButton = async (msg, userName) => {

  const telefono = msg.from;
  const opcion = msg.button;
  console.log(opcion)
  const name = userName || "Usuario"; 

  if (opcion === "CITA") {
    estadoService.setEstado(telefono, {
      estado: "CITA_FECHA"
    });

    await whatsappService.sendText(
      telefono,
      "📅 Perfecto.\n\nEnvía la fecha en formato:\nYYYY-MM-DD\n\nEjemplo: 2026-03-10"
    );
  }
};

exports.handleText = async (msg) => {

  const telefono = msg.from;
  const texto = msg.text.body.trim();
  const estadoData = estadoService.getEstado(telefono);
  // =========================
  // PEDIR FECHA
  // =========================
  if (estadoData.estado === "CITA_FECHA") {

    if (!validarFecha(texto)) {
      await whatsappService.sendText(
        telefono,
        "❌ Fecha inválida o pasada.\nUsa formato YYYY-MM-DD y que sea futura."
      );
      return;
    }

    estadoService.setEstado(telefono, {
      estado: "CITA_HORA",
      fecha: texto
    });

    await whatsappService.sendText(
      telefono,
      `✅ Fecha válida: ${texto}\n\n🕒 Horas disponibles:\n${HORAS_DISPONIBLES.join("\n")}\n\nResponde con la hora deseada.`
    );

    return;
  }

  // =========================
  // SELECCIONAR HORA
  // =========================
  if (estadoData.estado === "CITA_HORA") {

    if (!HORAS_DISPONIBLES.includes(texto)) {
      await whatsappService.sendText(
        telefono,
        "❌ Hora no disponible.\nSelecciona una de la lista."
      );
      return;
    }

    await whatsappService.sendText(
      telefono,
      `🎉 Cita confirmada:\n\n📅 Fecha: ${estadoData.fecha}\n🕒 Hora: ${texto}\n\nTe esperamos.`
    );

    estadoService.setEstado(telefono, { estado: "NEW" });
  }
};