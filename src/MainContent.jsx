import Card from "./Card";

export default function MainContent() {
  return (
    <section className="product-section">
      <div className="product-section-container">
        <h2 className="product-featured-heading">Featured Products</h2>
        <div className="product-card-list">
          <Card title="Premium Bluetooth Headphones" price="2,400 Baht" />
          <Card title="Classic Leather Watch" price="4,000 Baht" />
          <Card title="Organic Green Tea" price="79.99 Baht" />
        </div>
      </div>
    </section>
  );
}
