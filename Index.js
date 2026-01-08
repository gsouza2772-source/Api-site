const express = require("express");
const app = express();

app.use(express.json());

// "Banco" simples (pode virar banco depois)
let siteData = {
  titulo: "Finalizar compra",
  descricao: "Pagamento seguro",
  preco: "R$ 99,90",
  ativo: true,
  whatsapp: "5599999999999"
};

// Site público busca isso
app.get("/site", (req, res) => {
  res.json(siteData);
});

// Painel admin altera isso
app.post("/admin/update", (req, res) => {
  siteData = { ...siteData, ...req.body };
  res.json({ success: true, siteData });
});

app.get("/", (req, res) => {
  res.json({ status: "API online 🚀" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("API rodando");
});
