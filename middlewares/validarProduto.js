function validarProduto(req, res, next) {
  const { nome, preco } = req.body;
  if (!nome || nome.trim() === "") {
    return res.status(400).json({
      erro: "O nome do produto é obrigatório.",
    });
  }
  if (typeof preco !== "number" || preco <= 0) {
    return res.status(400).json({
      erro: "O preço deve ser um número maior que zero.",
    });
  }
  next();
}

module.exports = validarProduto;
