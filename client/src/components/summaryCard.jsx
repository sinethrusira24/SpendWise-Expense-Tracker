function SummaryCard({ total }) {
  return (
    <section className="summary-card">
      <h3>Total Expenses</h3>
      <h2>Rs. {total.toFixed(2)}</h2>
      <p>Your total spending so far</p>
    </section>
  );
}

export default SummaryCard;