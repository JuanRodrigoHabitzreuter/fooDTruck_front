import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "../App";
import api from "../api/axios";

// Mock da API
jest.mock("../api/axios");

describe("Food Truck App", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renderiza título e formulário inicial", () => {
    render(<App />);
    expect(screen.getByText("🍔 Food Truck")).toBeInTheDocument();
    expect(screen.getByText("Novo Pedido")).toBeInTheDocument();
  });

  test("carrega pedidos do backend", async () => {
    api.get.mockResolvedValueOnce({
      data: { sales: [{ id: 1, customer: "Maria", total_payable: 25, paid: true, payment_method: "pix", date: new Date().toISOString() }] }
    });

    render(<App />);
    expect(await screen.findByText("Maria")).toBeInTheDocument();
  });

  test("exibe mensagem de erro se falhar no fetch", async () => {
    api.get.mockRejectedValueOnce({ message: "Erro no servidor" });

    render(<App />);
    expect(await screen.findByText(/Erro no servidor/i)).toBeInTheDocument();
  });

  test("envia um novo pedido com sucesso", async () => {
    api.get.mockResolvedValueOnce({ data: { sales: [] } });
    api.post.mockResolvedValueOnce({
      data: { id: 2, customer: "João", total_payable: 50, paid: false, payment_method: "pix", date: new Date().toISOString() }
    });

    render(<App />);
    fireEvent.change(screen.getByPlaceholderText("Cliente"), { target: { value: "João" } });
    fireEvent.change(screen.getByPlaceholderText("Pedido (separado por vírgulas)"), { target: { value: "Hamburguer" } });
    fireEvent.change(screen.getByPlaceholderText("Total"), { target: { value: "50" } });
    fireEvent.click(screen.getByText("Realizar Pedido"));

    expect(await screen.findByText("João")).toBeInTheDocument();
    expect(await screen.findByText("R$ 50")).toBeInTheDocument();
  });

  test("mostra campos extras quando seleciona cartão", () => {
    render(<App />);
    fireEvent.change(screen.getByDisplayValue("Pix"), { target: { value: "cartão de crédito" } });

    expect(screen.getByPlaceholderText("Número do cartão")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Nome no cartão")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Validade (MM/AA)")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("CVV")).toBeInTheDocument();
  });
});

describe("API Integration Test", () => {
  test("GET /sales retorna dados do backend", async () => {
    const response = await api.get("/sales");
    expect(response.status).toBe(200);
    expect(Array.isArray(response.data.sales)).toBe(true);
  });
});
