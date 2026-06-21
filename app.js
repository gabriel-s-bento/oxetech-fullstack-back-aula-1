const express = require("express");

const produtosRoutes = require("./routes/produtos");

const app = express();

app.use(express.json());
app.use("/produtos", produtosRoutes);

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400) {
    return res.status(400).json({
      erro: "JSON inválido",
    });
  }
  next(err);
});

module.exports = app;
