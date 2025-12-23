import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/CartSlice";

const plants = {
  Indoor: [
    { id: 1, name: "Fern", price: 10, image: "https://via.placeholder.com/100" },
    { id: 2, name: "Palm", price: 15, image: "https://via.placeholder.com/100" },
    { id: 3, name: "Snake Plant", price: 12, image: "https://via.placeholder.com/100" },
    { id: 4, name: "Peace Lily", price: 14, image: "https://via.placeholder.com/100" },
    { id: 5, name: "Fiddle Leaf", price: 20, image: "https://via.placeholder.com/100" },
    { id: 6, name: "Rubber Plant", price: 18, image: "https://via.placeholder.com/100" },
  ],
  Succulent: [
    { id: 7, name: "Aloe", price: 8, image: "https://via.placeholder.com/100" },
    { id: 8, name: "Cactus", price: 7, image: "https://via.placeholder.com/100" },
    { id: 9, name: "Haworthia", price: 9, image: "https://via.placeholder.com/100" },
    { id: 10, name: "Echeveria", price: 6, image: "https://via.placeholder.com/100" },
    { id: 11, name: "Sedum", price: 5, image: "https://via.placeholder.com/100" },
    { id: 12, name: "Crassula", price: 8, image: "https://via.placeholder.com/100" },
  ],
  Flowering: [
    { id: 13, name: "Rose", price: 20, image: "https://via.placeholder.com/100" },
    { id: 14, name: "Orchid", price: 25, image: "https://via.placeholder.com/100" },
    { id: 15, name: "Tulip", price: 15, image: "https://via.placeholder.com/100" },
    { id: 16, name: "Lily", price: 18, image: "https://via.placeholder.com/100" },
    { id: 17, name: "Daisy", price: 10, image: "https://via.placeholder.com/100" },
    { id: 18, name: "Sunflower", price: 12, image: "https://via.placeholder.com/100" },
  ],
};

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <div>
      <h2>Plants</h2>

      {Object.keys(plants).map((category) => (
        <div key={category}>
          <h3>{category}</h3>

          {plants[category].map((p) => (
            <div key={p.id}>
              <img src={p.image} alt={p.name} />
              <p>
                {p.name} - ${p.price}
              </p>

              <button
                disabled={!!cartItems.find((i) => i.id === p.id)}
                onClick={() => dispatch(addItem(p))}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
