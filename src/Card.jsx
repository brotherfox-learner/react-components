import AddToCartButton from "./AddToCartButton";
export default function Card({ title, price }) {
  return (
    <div className="product-card">
      <img
        src="https://placehold.co/300x300"
        alt="The Lorem Ipsum for photos."
      />
      <h3>{title}</h3>
      <p className="product-price">{price}</p> 
      <AddToCartButton />
    </div>
  );
}
