const express = require("express");
const userRoutes = require("./routes/userRoutes");

const app = express();

const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  return res.status(200).json({
    name: "API Connect",
    status: "online",
  });
});

app.use("/api/users", userRoutes);

app.use((req, res) => {
  return res.status(404).json({
    error: {
      message: "Rota não encontrada.",
    },
  });
});

app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({
      error: {
        message: "O corpo da requisição contém um JSON inválido.",
      },
    });
  }

  console.error(error);

  return res.status(500).json({
    error: {
      message: "Erro interno do servidor.",
    },
  });
});

app.listen(port, () => {
  console.log(`API Connect executando em http://localhost:${port}`);
});
