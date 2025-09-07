export default function SalesList({ sales }) {
  if (!sales.length) return <p>Nenhum pedido encontrado.</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Número do pedido</th>
          <th>Cliente</th>
          <th>Total</th>
          <th>Pago</th>
          <th>Método</th>
          <th>Data</th>
        </tr>
      </thead>
      <tbody>
        {sales.map(sale => (
          <tr key={sale.id}>
            <td>{sale.id}</td>
            <td>{sale.customer}</td>
            <td>R$ {sale.total_payable}</td>
            <td>{sale.paid ? "✅" : "❌"}</td>
            <td>{sale.payment_method}</td>
            <td>{new Date(sale.date).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
