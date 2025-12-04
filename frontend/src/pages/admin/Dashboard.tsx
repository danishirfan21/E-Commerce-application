import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card bg-primary-50">
          <h3 className="text-lg font-semibold mb-2">Products</h3>
          <p className="text-3xl font-bold text-primary-600">-</p>
          <Link to="/admin/products" className="text-primary-600 text-sm hover:underline mt-2 inline-block">
            Manage Products
          </Link>
        </div>

        <div className="card bg-green-50">
          <h3 className="text-lg font-semibold mb-2">Orders</h3>
          <p className="text-3xl font-bold text-green-600">-</p>
          <Link to="/admin/orders" className="text-green-600 text-sm hover:underline mt-2 inline-block">
            View Orders
          </Link>
        </div>

        <div className="card bg-blue-50">
          <h3 className="text-lg font-semibold mb-2">Categories</h3>
          <p className="text-3xl font-bold text-blue-600">-</p>
          <Link to="/admin/categories" className="text-blue-600 text-sm hover:underline mt-2 inline-block">
            Manage Categories
          </Link>
        </div>

        <div className="card bg-purple-50">
          <h3 className="text-lg font-semibold mb-2">Revenue</h3>
          <p className="text-3xl font-bold text-purple-600">$-</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Link to="/admin/products" className="card hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-bold mb-2">Products Management</h3>
          <p className="text-gray-600">Add, edit, and manage your product inventory</p>
        </Link>

        <Link to="/admin/categories" className="card hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-bold mb-2">Categories</h3>
          <p className="text-gray-600">Organize products into categories</p>
        </Link>

        <Link to="/admin/orders" className="card hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-bold mb-2">Orders</h3>
          <p className="text-gray-600">View and manage customer orders</p>
        </Link>
      </div>
    </div>
  );
}
