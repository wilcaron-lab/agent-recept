const express = require("express");
const twilio = require("twilio");

const app = express();

// IMPORTANT pour Twilio (form-urlencoded)
app.use(express.urlencoded({ extended: false }));

// Route d’entrée pour les appels Twilio
app.post("/", (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();

  twiml.say(
    { language: "fr-CA", voice: "Polly.Chantal" },
    "Bonjour. Vous êtes bien chez Napa Autopro. Comment puis-je vous aider?"
  );

  twiml.gather({
    input: "speech",
    language: "fr-CA",
    timeout: 5,
    action: "/process",
    method: "POST"
  });

  res.type("text/xml");
  res.send(twiml.toString());
});

// Traitement de ce que la personne dit
app.post("/process", (req, res) => {
  const userSpeech = req.body.SpeechResult || "rien du tout";

  const twiml = new twilio.twiml.VoiceResponse();

  twiml.say(
    { language: "fr-CA", voice: "Polly.Chantal" },
    `Vous avez dit : ${userSpeech}`
  );

  // On recommence
  twiml.redirect({ method: "POST" }, "/");

  res.type("text/xml");
  res.send(twiml.toString());
});

// OBLIGATOIRE pour Cloud Run
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log("Server listening on port", PORT);
});
