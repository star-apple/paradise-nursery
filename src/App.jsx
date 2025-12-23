import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";
import AboutUs from "./components/AboutUs";
import { useSelector } from "react-redux";
import "./App.css";

function Home() {
  const navigate = useNavigate();
  return (
    <div className="background-image">
      <h1>Welcome to Paradise Nursery</h1>
      <button onClick={() => navigate("/plants")}>
        Get Started
      </button>
    </div>
  );
}

export default function App() {
  const count = useSelector((state) => state.cart.totalQuantity);

  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/plants">Plants</Link> |{" "}
        <Link to="/cart">Cart ({count})</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plants" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
      </Routes>
    </BrowserRouter>
  );
}
