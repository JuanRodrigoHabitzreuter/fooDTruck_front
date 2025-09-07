import { useState } from "react";

export default function OrderForm({ onSubmit, loading }) {
  const [customer, setCustomer] = useState("");
  const [order, setOrder] = useState("");
  const [total, setTotal] = useState("");
  const [paid, setPaid] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("pix");

  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      customer,
      order: order.split(",").map(item => ({ item: item.trim(), qtd: 1 })),
      total_payable: parseFloat(total),
      paid,
      payment_method: paymentMethod,
      card: (paymentMethod.includes("cartão")) ? { number: cardNumber, name: cardName, expiry: cardExpiry, cvv: cardCvv } : undefined
    };

    onSubmit(payload, () => {
      setCustomer(""); setOrder(""); setTotal(""); setPaid(false);
      setPaymentMethod("pix"); setCardNumber(""); setCardName("");
      setCardExpiry(""); setCardCvv("");
    });
  };

  return (
    <form onSubmit={handleSubmit} className="order-form">
      <h2>Novo Pedido</h2>
      <input type="text" placeholder="Cliente" value={customer} onChange={e => setCustomer(e.target.value)} required disabled={loading}/>
      <input type="text" placeholder="Pedido (separado por vírgulas)" value={order} onChange={e => setOrder(e.target.value)} required disabled={loading}/>
      <input type="number" step="0.01" placeholder="Total" value={total} onChange={e => setTotal(e.target.value)} required disabled={loading}/>
      <label>Método de Pagamento:
        <select value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)} disabled={loading}>
          <option value="pix">Pix</option>
          <option value="cartão de crédito">Cartão de Crédito</option>
          <option value="cartão de débito">Cartão de Débito</option>
          <option value="dinheiro">Dinheiro</option>
        </select>
      </label>

      {(paymentMethod.includes("cartão")) && (
        <div className="card-info">
          <input type="text" placeholder="Número do cartão" value={cardNumber} onChange={e => setCardNumber(e.target.value)} required disabled={loading}/>
          <input type="text" placeholder="Nome no cartão" value={cardName} onChange={e => setCardName(e.target.value)} required disabled={loading}/>
          <input type="text" placeholder="Validade (MM/AA)" value={cardExpiry} onChange={e => setCardExpiry(e.target.value)} required disabled={loading}/>
          <input type="text" placeholder="CVV" value={cardCvv} onChange={e => setCardCvv(e.target.value)} required disabled={loading}/>
        </div>
      )}

      <button type="submit" disabled={loading}>{loading ? "Processando..." : "Realizar Pedido"}</button>
    </form>
  );
}
