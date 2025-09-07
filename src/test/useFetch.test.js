import { getUsers } from "../test/app.test";

describe("getUsers", () => {
  beforeEach(() => {
    global.fetch = jest.fn(); // mocka o fetch global
  });

  test("retorna dados quando fetch resolve", async () => {
    const mockData = [{ id: 1, name: "Maria" }];

    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    const result = await getUsers();

    expect(result).toEqual(mockData);
    expect(global.fetch).toHaveBeenCalledWith("https://jsonplaceholder.typicode.com/users");
  });

  test("lança erro quando resposta não é ok", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      json: async () => ({}),
    });

    await expect(getUsers()).rejects.toThrow("Erro ao buscar usuários");
  });
});
