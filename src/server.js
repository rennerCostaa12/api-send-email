const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const { Resend } = require("resend");

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const resendApiKey = process.env.RESEND_API_KEY;
const emailFrom = process.env.RESEND_FROM_EMAIL;
const emailTo = process.env.RESEND_TO_EMAIL;
const resend = new Resend(resendApiKey);

app.use(cors());
app.use(express.json());

app.get("/", (_request, response) => {
  response.json({
    message: "Aqui é o Brasil!!!!",
  });
});

app.post("/send-email-portfolio", async (request, response) => {
  const { text, nameCustomer, emailCustomer } = request.body;

  if (!nameCustomer || !emailCustomer || !text) {
    return response.status(400).json({
      error: "Informe 'nameCustomer', 'emailCustomer', 'text'.",
    });
  }


  const templateEmail = `
    <h2>Novo contato - Portfólio</h2>
    <p><strong>Nome:</strong> ${nameCustomer}</p>
    <p><strong>Email:</strong> ${emailCustomer}</p>
    <p>${text}</p>
  `;

  try {
    await resend.emails.send({
      from: emailFrom,
      to: emailTo,
      replyTo: emailCustomer,
      subject: "Portfólio Renner Costa",
      html: templateEmail,
    });

    return response.status(200).json({
      message: "Email enviado com sucesso."
    });
  } catch (error) {
    return response.status(500).json({
      error: "Falha ao enviar email.",
      details: error.message,
    });
  }
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Servidor executando na porta ${port}`);
  });
}

module.exports = app;
