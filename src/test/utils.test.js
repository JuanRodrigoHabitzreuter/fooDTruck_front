import { checkInternetConnection, formatPrice } from "../test/app.test";

describe("Utils Functions", () => {
  beforeEach(() => {
    global.fetch = jest.fn(); // mock global fetch
  });

  test("checkInternetConnection retorna true quando fetch resolve", async () => {
    global.fetch.mockResolvedValueOnce({}); // simula sucesso
    const result = await checkInternetConnection();
    expect(result).toBe(true);
    expect(global.fetch).toHaveBeenCalledWith("https://www.google.com", { method: "HEAD", mode: "no-cors" });
  });

  test("checkInternetConnection retorna false quando fetch rejeita", async () => {
    global.fetch.mockRejectedValueOnce(new Error("Sem conexão"));
    const result = await checkInternetConnection();
    expect(result).toBe(false);
  });

  test("formatPrice formata valores corretamente", () => {
    expect(formatPrice(10)).toBe("R$ 10.00");
    expect(formatPrice(3.5)).toBe("R$ 3.50");
    expect(formatPrice("25.7")).toBe("R$ 25.70");
  });
});
