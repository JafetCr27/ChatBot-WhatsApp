const estadoService = require("./estado.service");
const whatsappService = require("./whatsapp.service");
const { validarFecha } = require("../utils/date.validator");
const { esSaludo } = require("../utils/date.validator");
const HORAS_DISPONIBLES = ["09:00", "10:00", "11:00", "14:00", "15:00"];
exports.handleMsg = async (msg, userName) => {

    const telefono = msg.from;
    const texto = msg.text.body;
    const name = userName;
    const estadoData = estadoService.getEstado(telefono);
    // Cliente nuevo o saludo
    if (estadoData.estado === "NEW" && esSaludo(texto)) {
        await whatsappService.sendTemplateMessage(telefono, 'bienvenida_opciones', 'es', msg.id);
        estadoService.setEstado(telefono, { estado: "NEW" });
        return
    }
    if (estadoData.estado === "CITA") {
        if (!validarFecha(texto)) {
            await whatsappService.replyMessage(
                telefono,
                "❌ Fecha inválida o pasada.\nUsa formato YYYY-MM-DD y que sea futura.",
                msg.id
            );
            return;
        }
        estadoService.setEstado(telefono, {
            estado: "CITA_HORA",
            fecha: texto
        });
        await whatsappService.replyMessage(
            telefono,
            `✅ Fecha válida: ${texto}\n\n🕒 Horas disponibles:\n${HORAS_DISPONIBLES.join("\n")}\n\nResponde con la hora deseada.`,
            msg.id
        );
        return;
    }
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
            `🎉 Cita confirmada:\n\n📅 Fecha: ${estadoData.fecha}\n🕒 Hora: ${texto}\n\nTe esperamos. ${name}`
        );
        await whatsappService.sendLocation(
            telefono,
            9.930873886619505, 
            -84.14390229656036,
            "Denarium Oficinas",
            "San José Province, San Rafael de Escazú"
        );
        estadoService.setEstado(telefono, { estado: "NEW" });
        return
    }
    // Cliente escribe algo raro → volver al menú
    await whatsappService.sendTemplateMessage(telefono, 'bienvenida_opciones', 'es', msg.id);
    estadoService.setEstado(telefono, { estado: "NEW" });
    return;
};

exports.handleButton = async (msg, userName) => {
    const telefono = msg.from;
    const opcion = msg.button.payload;
    const name = userName; 
    if (opcion === "Información") {
        estadoService.setEstado(telefono, { estado: "INFO" });
        await whatsappService.replyMessage(
            telefono,
            "📄 Ofrecemos servicios profesionales.\n\nEscribe *menu* para volver al menú.",
            msg.id
        );
    }
    if (opcion === "Agendar Cita") {
        estadoService.setEstado(telefono, { estado: "CITA" });
        await whatsappService.replyMessage(
            telefono,
            "📅 Perfecto.\n\nEnvía la fecha en formato:\nYYYY-MM-DD\n\nEjemplo: 2026-03-10",
            msg.id
        );
    }
    // 🔹 AGENTE
    if (opcion === "Hablar con un Agente") {
        estadoService.setEstado(telefono, { estado: "AGENTE" });
        await whatsappService.replyMessage(
            telefono,
            "👤 Te estamos comunicando con un agente humano.",
            msg.id
        );
    // Aquí luego conectas con Odoo
    }       
    return;
};  