import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const { items } = useSelector((state) => state.cart);

  return (
    <header className="bg-gray-800 text-white p-4 flex justify-between">
      <Link to="/" className="font-bold text-xl">E-Commerce</Link>
      <nav className="flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({items.length})</Link>
        <Link to="/login">Login</Link>
      </nav>
    </header>
  );
};

export default Header;
