const request = require("supertest");
const app = require("../app");

describe("POST /produtos", () => {
  it("Deve retornar 201 para produto válido", async () => {
    const response = await request(app).post("/produtos").send({
      nome: "Notebook",
      preco: 3500,
    });
    expect(response.status).toBe(201);
  });

  it("Deve retornar 400 para nome vazio", async () => {
    const response = await request(app).post("/produtos").send({
      nome: "",
      preco: 3500,
    });
    expect(response.status).toBe(400);
    expect(response.body.erro).toBe("O nome do produto é obrigatório.");
  });

  it("deve retornar 400 para npreço inválido", async () => {
    const response = await request(app).post("/produtos").send({
      nome: "Notebook",
      preco: -10,
    });
    expect(response.status).toBe(400);
    expect(response.body.erro).toBe(
      "O preço deve ser um número maior que zero.",
    );
  });
});
