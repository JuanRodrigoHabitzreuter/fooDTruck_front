import "./screen.css";
import { useState, useEffect } from "react";
import api from "../api/axios";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Sale() {
  const [sales, setSales] = useState([]);
  const [customer, setCustomer] = useState("");
  const [orderItems, setOrderItems] = useState([
    { item: "", qtd: 1, price: "" },
  ]);
  const [paid, setPaid] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("pix");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Buscar vendas do backend
  const fetchSales = async () => {
    try {
      setError("");
      const res = await api.get("/sales");

      // Garante que sales seja sempre um array
      if (Array.isArray(res.data)) {
        setSales(res.data);
      } else {
        setSales([]);
        setError("Resposta inesperada do servidor: esperado array de vendas.");
      }
    } catch (err) {
      const errorMessage =
        err.response?.data?.error || err.message || "Erro ao buscar vendas";
      setError(errorMessage);
    }
  };

  useEffect(() => {
    fetchSales();
  }, []);

  const addOrderItem = () => {
    setOrderItems((prevItems) => [
      ...prevItems,
      { item: "", qtd: 1, price: "" },
    ]);
  };

  const updateOrderItem = (index, field, value) => {
    setOrderItems((prevItems) => {
      const newItems = [...prevItems];
      newItems[index][field] =
        field === "qtd" || field === "price" ? Number(value) : value;
      return newItems;
    });
  };

  const clearForm = () => {
    setCustomer("");
    setOrderItems([{ item: "", qtd: 1, price: "" }]);
    setPaid(false);
    setPaymentMethod("pix");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = {
        customer,
        order_items: orderItems,
        paid,
        payment_method: paymentMethod,
        userId: 1, // Ajuste conforme sua autenticação
      };

      const res = await api.post("/sales", payload);

      // Atualiza lista de vendas de forma segura
      setSales((prev) =>
        Array.isArray(prev) ? [...prev, res.data] : [res.data]
      );

      // Limpa o formulário para novo pedido
      clearForm();

      // Opcional: refaz a busca para garantir dados sincronizados
      await fetchSales();
    } catch (err) {
      const errorMessage =
        err.response?.data?.error || err.message || "Erro ao criar venda";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tela-inicial-container">
      <Header />

      {error && (
        <div className="error-message">
          ⚠️ {error}
          <button onClick={() => setError("")} className="close-error">
            ×
          </button>
        </div>
      )}

      <main className="main-content">
        <form onSubmit={handleSubmit} className="order-form">
          <h2>Novo Pedido</h2>

          <input
            type="text"
            placeholder="Cliente"
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
            required
            disabled={loading}
          />

          <h3>Itens do Pedido</h3>
          {orderItems.map((item, index) => (
            <div key={index} className="order-item">
              <input
                type="text"
                placeholder="Produto"
                value={item.item}
                onChange={(e) => updateOrderItem(index, "item", e.target.value)}
                required
              />
              <input
                type="number"
                min="1"
                value={item.qtd}
                onChange={(e) => updateOrderItem(index, "qtd", e.target.value)}
                required
              />
              <input
                type="number"
                step="0.01"
                placeholder="Preço"
                value={item.price}
                onChange={(e) =>
                  updateOrderItem(index, "price", e.target.value)
                }
                required
              />
            </div>
          ))}
          <button type="button" onClick={addOrderItem} disabled={loading}>
            + Adicionar item
          </button>

          <label>
            Método de Pagamento:
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              disabled={loading}
            >
              <option value="pix">Pix</option>
              <option value="cartão de crédito">Cartão de Crédito</option>
              <option value="cartão de débito">Cartão de Débito</option>
              <option value="dinheiro">Dinheiro</option>
            </select>
          </label>

          <label>
            Pago?
            <input
              type="checkbox"
              checked={paid}
              onChange={(e) => setPaid(e.target.checked)}
              disabled={loading}
            />
          </label>

          <button type="submit" disabled={loading}>
            {loading ? "Processando..." : "Realizar Pedido"}
          </button>
        </form>

        <section className="sales-list">
          <h2>Pedidos Realizados ({sales.length})</h2>
          {sales.length === 0 ? (
            <p>Nenhum pedido encontrado.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Cliente</th>
                  <th>Total</th>
                  <th>Pago</th>
                  <th>Método</th>
                  <th>Data</th>
                </tr>
              </thead>
              <tbody>
                {Array.isArray(sales) &&
                  sales.map((sale) => (
                    <tr key={sale.id}>
                      <td>{sale.order_code}</td>
                      <td>{sale.customer}</td>
                      <td>R$ {sale.total_payable}</td>
                      <td>{sale.paid ? "✅" : "❌"}</td>
                      <td>{sale.payment_method}</td>
                      <td>{new Date(sale.date).toLocaleString()}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Sale;
