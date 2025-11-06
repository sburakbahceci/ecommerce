import { Link, Outlet } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="flex">
      <aside className="w-64 bg-gray-100 h-screen p-4">
        <h2 className="text-lg font-bold mb-4">Admin Panel</h2>
        <ul>
          <li><Link to="products" className="block py-2">Ürünler</Link></li>
          <li><Link to="orders" className="block py-2">Siparişler</Link></li>
        </ul>
      </aside>
      <main className="flex-1 p-6 bg-gray-50">
        <Outlet />
      </main>
    </div>
  );
}
