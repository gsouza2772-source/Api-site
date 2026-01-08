const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔐 Senha simples do admin (troque!)
const ADMIN_KEY = "admin123";

// 🧠 Dados do site (controla o site público)
let siteData = {
  status: "online",
  titulo: "Finalizar compra",
  descricao: "Pagamento seguro e rápido",
  preco: "R$ 99,90",
  whatsapp: "5599999999999",
  mensagem: "Compra segura pelo WhatsApp"
};

// 🌍 Site público busca os dados aqui
app.get("/site", (req, res) => {
  res.json(siteData);
});

// 🔧 Admin atualiza os dados
app.post("/admin/update", (req, res) => {
  const { key } = req.query;

  if (key !== ADMIN_KEY) {
    return res.status(401).json({ error: "Não autorizado" });
  }

  siteData = { ...siteData, ...req.body };

  res.json({
    success: true,
    siteData
  });
});

// 🔄 Ativar / Desativar site
app.post("/admin/status", (req, res) => {
  const { key } = req.query;

  if (key !== ADMIN_KEY) {
    return res.status(401).json({ error: "Não autorizado" });
  }

  siteData.status = siteData.status === "online" ? "offline" : "online";

  res.json({
    success: true,
    status: siteData.status
  });
});

// 🟢 Teste
app.get("/", (req, res) => {
  res.json({ status: "API ONLINE 🚀" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("API rodando na porta", PORT);
});
