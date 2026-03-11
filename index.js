require("./config/env");
const express = require("express");
const webhookRoutes = require("./routes/webhook.routes");
const app = express();
app.use(express.json());

app.use("/webhook", webhookRoutes);

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});














// const { default: axios } = require('axios');
// const express = require('express');
// const PORT = 3000;
// const WHATSAPP_ACCESS_TOKEN = 'EAAJaKcylqnEBQ9lHuYjbugyHNwVv9ZCCsdsXUVPfWoK4pNta6pFIX8hBFnbUJeKYe7tcAYK0ZAPtDFI3aZC50tU9Kl7ZCQ1UJllQoxmehYKijJbuZCmCTzsuQDgCeNa254AhC6ZAMKjXu7vKnEGYAhuRCtpfH96zNUqIiRtzigU1kaoesMLN2Q5mIBc6fHazVe8QZDZD';
// const verifyToken = 'my-verify-token';

// const app = express();
// const estados = {};
// app.use(express.json());

// // Webhook verification (GET)
// app.get('/webhook', (req, res) => {
//   const mode = req.query['hub.mode'];
//   const token = req.query['hub.verify_token'];
//   const challenge = req.query['hub.challenge'];

//   if (mode === 'subscribe' && token === verifyToken) {
//     console.log('Webhook verificado correctamente');
//     return res.status(200).send(challenge);
//   }
//   return res.sendStatus(403);
// });
    
// // Endpoint para recibir mensajes (POST)
// // app.post('/webhook',async (req, res) => {
// //    const estados = {};
// //     const {entry} = req.body;
// //     if(!entry || entry.length === 0) { 
// //         return res.sendStatus(400).send('No se recibieron datos');
// //     }
// //     const changes = entry[0].changes;
// //     if(!changes || changes.length === 0) {
// //         return res.sendStatus(400).send('No se recibieron cambios');
// //     }   

// //     const statuses = changes[0].value.statuses ? changes[0].value.statuses[0]: null;
// //     const messages = changes[0].value.messages ? changes[0].value.messages[0]: null;
// //     const telefono = messages.from;
// //     const texto = messages.text?.body?.toLowerCase() || "";
// //     const estadoActual = estados[telefono] || "NEW";

// //     console.log(texto);
// //     console.log(telefono);

// //     if(statuses) {
// //         console.log(
// //             `MESSAGE STATUS UPDATE: 
// //              ID: ${statuses.id}, 
// //              STATUS: ${statuses.status}, 
// //              TIMESTAMP: ${statuses.timestamp}
// //              From: ${messages.from}`
// //         )
// //     }
// //     if(messages) {
// //         /* =========================
// //             1️⃣ MENSAJE DE TEXTO
// //             ========================= */
// //         if (messages.type === "text") {

// //             // Cliente nuevo o saludo
// //             if (estadoActual === "NEW" && esSaludo(texto)) {
// //                 await sendTemplateMessage(telefono, 'bienvenida_opciones', 'es', messages.id);
// //              //   estados[telefono] = "MENU";
// //                 return res.sendStatus(200);
// //             }
// //             // Cliente escribe algo raro → volver al menú
// //             await sendTemplateMessage(telefono, 'bienvenida_opciones', 'es', messages.id);
// //             estados[telefono] = "MENU";
// //            // return res.sendStatus(200);
// //         }
// //         /* =========================
// //             2️⃣ BOTONES DEL MENÚ
// //             ========================= */
// //         // if (messages.type === "interactive") {

// //         //     const opcion = messages.interactive.button_reply.id;
// //         //     // 🔹 INFORMACIÓN
// //         //     if (opcion === "INFO") {
// //         //         estados[telefono] = "INFO";
// //         //         await enviarTexto(
// //         //             telefono,
// //         //             "📄 Ofrecemos servicios profesionales.\n\nEscribe *menu* para volver al menú."
// //         //         );
// //         //     }
// //         //     // 🔹 CITA
// //         //     if (opcion === "CITA") {
// //         //         estados[telefono] = "CITA";
// //         //         await enviarTexto(
// //         //             telefono,
// //         //             "📅 Perfecto.\nPor favor indícanos:\n• Fecha\n• Hora\n• Nombre"
// //         //         );
// //         //     }
// //         //     // 🔹 AGENTE
// //         //     if (opcion === "AGENTE") {
// //         //         estados[telefono] = "AGENTE";
// //         //         await enviarTexto(
// //         //             telefono,
// //         //             "👤 Te estamos comunicando con un agente humano."
// //         //         );
// //         //     // Aquí luego conectas con Odoo
// //         //     }       
// //         //  return res.sendStatus(200);
// //         // }
        
// //         // if(messages.type === 'text') {
// //         //     if(esSaludo(messages.text.body)) {
// //         //         //replyMessage(messages.from, '¡Hola! ¿Cómo puedo ayudarte?', messages.id);
// //         //         sendTemplateMessage(messages.from, 'bienvenida_opciones', 'es', messages.id);
// //         //     }
// //         // }
// //     }
// //     res.sendStatus(200);
// // });


// app.post("/webhook", async (req, res) => {
//     const msg = req.body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
//     const profile = req.body?.entry?.[0]?.changes?.[0]?.value?.contacts?.[0];
//     if (!msg || !profile) return res.sendStatus(200);
    
//     const name = profile.profile.name;
//     const telefono = msg.from;
//     const texto = msg.text?.body?.toLowerCase() || "";
//     const estadoActual = estados[telefono] || "NEW";

// //   /* =========================
// //      1️⃣ MENSAJE DE TEXTO
// //      ========================= */
// //   if (msg.type === "text") {

// //     // Cliente nuevo o saludo
// //     if (estadoActual === "NEW" && esSaludo(texto)) {
// //       await sendTemplateMessage(telefono, 'bienvenida_opciones', 'es', msg.id );
// //       estados[telefono] = "MENU";
// //       return res.sendStatus(200);
// //     }
// //     if (estadoActual === "CITA") {
// //         console.log(msg)
// //         await agendarCita(telefono, texto, msg.id);
// //         return res.sendStatus(200);
// //     }
// //     // Cliente escribe algo raro → volver al menú
// //     await sendTemplateMessage(telefono, 'bienvenida_opciones', 'es', msg.id);
// //     estados[telefono] = "MENU";
// //     return res.sendStatus(200);
// //   }

// //   /* =========================
// //      2️⃣ BOTONES DEL MENÚ
// //      ========================= */
// //   if (msg.type === "button") {

// //     const opcion = msg.button.payload;
// //     // 🔹 INFORMACIÓN
// //     if (opcion === "Información") {
// //       estados[telefono] = "INFO";
// //       await replyMessage(
// //         telefono,
// //         "📄 Ofrecemos servicios profesionales.\n\nEscribe *menu* para volver al menú.",
// //         msg.id
// //       );
// //     }

// //     // 🔹 CITA
// //     if (opcion === "Agendar Cita") {
// //       estados[telefono] = "CITA";
// //       await replyMessage(
// //         telefono,
// //         "📅 Perfecto.\nPor favor indícanos:\n• Fecha\n• Hora\n• Nombre",
// //         msg.id
// //       );
// //     }

// //     // 🔹 AGENTE
// //     if (opcion === "Hablar con un Agente") {
// //       estados[telefono] = "AGENTE";
// //       await replyMessage(
// //         telefono,
// //         "👤 Te estamos comunicando con un agente humano.",
// //         msg.id
// //       );

// //       // Aquí luego conectas con Odoo
// //     }

// //     return res.sendStatus(200);
// //   }
//   res.sendStatus(200);
// });

// async function agendarCita(telefono, texto, id) {
//     // Aquí parseas el texto para extraer fecha, hora y nombre
//     // Por simplicidad, asumamos que el cliente escribe: "Fecha: 2024-07-01 Hora: 15:00 Nombre: Juan Pérez"
//     const fechaMatch = texto.match(/Fecha:\s*(\d{4}-\d{2}-\d{2})/);
//     const horaMatch = texto.match(/Hora:\s*(\d{2}:\d{2})/);
//     const nombreMatch = texto.match(/Nombre:\s*([a-zA-Z\s]+)/); 

//     console.log(fechaMatch)
//     console.log(horaMatch)
//     console.log(nombreMatch)    

//     if (!fechaMatch || !horaMatch || !nombreMatch) {
//         await replyMessage(
//             telefono,
//             "❌ No pude entender la información. Por favor asegúrate de seguir el formato:\nFecha: YYYY-MM-DD Hora: HH:MM Nombre: Tu Nombre",
//             id
//         );
//         return;
//     }
//     await replyMessage(
//             telefono,
//             "Cita agendada para " + nombreMatch[1].trim() + " el " + fechaMatch[1] + " a las " + horaMatch[1] + ".\n\nGracias por elegirnos.",
//             id
//         );

// }

// async function sendMessage(to, body) {
//     await axios({
//         url: 'https://graph.facebook.com/v22.0/1042805062242059/messages',
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${WHATSAPP_ACCESS_TOKEN}`
//         },
//         data: JSON.stringify({
//             messaging_product: "whatsapp",
//             to,  
//             type: "text",
//             text: {
//                 body
//             }   
//         })
//     });
// }
// async function replyMessage(to, body, messageId) {
//     await axios({
//         url: 'https://graph.facebook.com/v22.0/1042805062242059/messages',
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${WHATSAPP_ACCESS_TOKEN}`
//         },
//         data: JSON.stringify({
//             messaging_product: "whatsapp",
//             to,  
//             type: "text",
//             text: {
//                 body
//             },
//             context: {
//                 message_id: messageId
//             }
//         })
//     });
// }
// async function sendTemplateMessage(to, templateName, languageCode, messageId) {
//     await axios({
//         url: 'https://graph.facebook.com/v22.0/1042805062242059/messages',
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${WHATSAPP_ACCESS_TOKEN}`
//         },
//         data: JSON.stringify({
//             messaging_product: "whatsapp",
//             to,  
//             type: "template",
//             template: {
//                 name: templateName,
//                 language: {
//                     code: languageCode
//                 },
//                 components: [
//                     {
//                     type: "header",
//                     parameters: [
//                             {
//                             type: "image",
//                             image: {
//                                 link: "https://denariumappbucket.s3.us-east-2.amazonaws.com/WhatsAppAPI/denariumPensiones.jpg"
//                                 }
//                             }
//                         ]
//                     }
//                 ]
//             },
//             context: {
//                 message_id: messageId
//             }
//         })
//     });
// }
// function esSaludo(texto) {
//   return ["hola", "informacion", "información", "servicio", "servicios"].some(
//     p => texto.includes(p)
//   );
// }
// app.listen(PORT, () => { console.log(`Servidor corriendo en puerto ${PORT}`);});