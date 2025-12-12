import { NavLink } from "react-router-dom";

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg fixed h-full">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold text-blue-600">Admin Panel</h2>
        </div>

        <nav className="p-4 space-y-2">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-lg font-medium 
      ${isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-blue-50"}`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/categories"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-lg font-medium 
      ${isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-blue-50"}`
            }
          >
            Categories
          </NavLink>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-lg font-medium 
      ${isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-blue-50"}`
            }
          >
            Products
          </NavLink>

          <NavLink
            to="/orders"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-lg font-medium 
      ${isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-blue-50"}`
            }
          >
            Orders
          </NavLink>

          <button
            className="block w-full text-left px-4 py-2 mt-4 rounded-lg text-gray-700 hover:bg-blue-50"
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/login";
            }}
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* Main content wrapper */}
      <div className="flex-1 ml-64">
        {/* Top Header */}
        <header className="w-full bg-white shadow p-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-800">
            Admin Dashboard
          </h1>
        </header>

        {/* Content area */}
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
