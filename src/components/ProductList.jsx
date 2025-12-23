import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/CartSlice";

const plants = [
  { id: 1, name: "Fern", price: 10, category: "Indoor" },
  { id: 2, name: "Palm", price: 15, category: "Indoor" },
  { id: 3, name: "Cactus", price: 8, category: "Succulent" },
  { id: 4, name: "Aloe", price: 12, category: "Succulent" },
  { id: 5, name: "Rose", price: 20, category: "Flowering" },
  { id: 6, name: "Orchid", price: 25, category: "Flowering" },
];

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  return (
    <div>
      <h2>Plants</h2>
      {plants.map(p => (
        <div key={p.id}>
          <span>{p.name} - ${p.price}</span>
          <button
            disabled={cartItems.find(i => i.id === p.id)}
            onClick={() => dispatch(addToCart(p))}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
