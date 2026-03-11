const axios = require("axios");

exports.sendText = async (to, message) => {

  await axios.post(
    `https://graph.facebook.com/${process.env.GRAPH_VERSION}/${process.env.PHONE_NUMBER_ID}/messages`,
    {
      messaging_product: "whatsapp",
      to,
      type: "text",
      text: { body: message }
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
        "Content-Type": "application/json"
      }
    }
  );
};
exports.replyMessage = async (to, body, messageId) => {
    await axios({
        url: `https://graph.facebook.com/${process.env.GRAPH_VERSION}/${process.env.PHONE_NUMBER_ID}/messages`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.WHATSAPP_TOKEN}`
        },
        data: JSON.stringify({
            messaging_product: "whatsapp",
            to,  
            type: "text",
            text: {
                body
            },
            context: {
                message_id: messageId
            }
        })
    });
}
exports.sendTemplateMessage = async (to, templateName, languageCode, messageId) => {
    await axios({
        url: `https://graph.facebook.com/${process.env.GRAPH_VERSION}/${process.env.PHONE_NUMBER_ID}/messages`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.WHATSAPP_TOKEN}`
        },
        data: JSON.stringify({
            messaging_product: "whatsapp",
            to,  
            type: "template",
            template: {
                name: templateName,
                language: {
                    code: languageCode
                },
                components: [
                    {
                    type: "header",
                    parameters: [
                            {
                            type: "image",
                            image: {
                                link: "https://denariumappbucket.s3.us-east-2.amazonaws.com/WhatsAppAPI/denariumPensiones.jpg"
                                }
                            }
                        ]
                    }
                ]
            },
            context: {
                message_id: messageId
            }
        })
    });
}

exports.sendLocation = async (to, latitude, longitude, name, address) => {
  await axios.post(
    `https://graph.facebook.com/${process.env.GRAPH_VERSION}/${process.env.PHONE_NUMBER_ID}/messages`,
    {
      messaging_product: "whatsapp",
      to,
      type: "location",
      location: {
        latitude,
        longitude,
        name,
        address
      }
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
        "Content-Type": "application/json"
      }
    }
  );
};