const express = require("express");
const router = express.Router();

const validarProduto = require("../middlewares/validarProduto");

router.post("/", validarProduto, (req, res) => {
  res.status(201).json({
    mensagem: "Produto cadastrado com sucesso",
    produto: req.body,
  });
});

module.exports = router;
