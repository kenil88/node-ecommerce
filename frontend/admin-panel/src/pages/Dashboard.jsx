import AdminLayout from "../layouts/AdminLayout";

export default function Dashboard() {
  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 shadow rounded-lg">
          <h2 className="text-xl font-medium">Total Categories</h2>
          <p className="text-3xl font-bold text-blue-600 mt-2">12</p>
        </div>

        <div className="bg-white p-6 shadow rounded-lg">
          <h2 className="text-xl font-medium">Total Products</h2>
          <p className="text-3xl font-bold text-green-600 mt-2">58</p>
        </div>

        <div className="bg-white p-6 shadow rounded-lg">
          <h2 className="text-xl font-medium">Total Orders</h2>
          <p className="text-3xl font-bold text-purple-600 mt-2">270</p>
        </div>
      </div>
    </AdminLayout>
  );
}
