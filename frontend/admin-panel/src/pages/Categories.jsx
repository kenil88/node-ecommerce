import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import api from "../api/axios";

export default function Categories() {
  const [name, setName] = useState("");
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const res = await api.get("/category");
      setCategories(res.data);
      setLoading(false);
    } catch (err) {
      setError("Failed to load categories");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Add category
  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      await api.post("/category", { name });
      setName("");
      fetchCategories(); // refresh list
    } catch (err) {
      alert(err.response?.data?.message || "Error creating category");
    }
  };

  // Delete category
  const deleteCategory = async (id) => {
    if (!confirm("Are you sure?")) return;

    try {
      await api.delete(`/category/${id}`);
      fetchCategories();
    } catch (err) {
      alert("Delete failed");
    }
  };

  const startEdit = (cat) => {
    setEditingId(cat._id);
    setEditingName(cat.name);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingName("");
  };

  const saveEdit = async (id) => {
    try {
      await api.put(`/category/${id}`, { name: editingName });

      setEditingId(null);
      setEditingName("");
      fetchCategories(); // refresh
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold mb-6">Categories</h1>

      {/* Add Category Form */}
      <form
        onSubmit={handleAddCategory}
        className="flex gap-4 mb-6 bg-white p-6 shadow rounded-lg w-full max-w-xl"
      >
        <input
          type="text"
          placeholder="Category Name"
          className="flex-1 border border-gray-300 rounded-lg p-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Add
        </button>
      </form>

      {/* Categories Table */}
      <div className="bg-white shadow rounded-lg p-6">
        {loading ? (
          <p>Loading...</p>
        ) : categories.length === 0 ? (
          <p>No categories found.</p>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b text-left">
                <th className="p-3">Name</th>
                <th className="p-3">Slug</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>

            <tbody>
              {categories.map((cat) => (
                <tr key={cat._id} className="border-b">
                  <td className="p-3">
                    {editingId === cat._id ? (
                      <input
                        type="text"
                        className="border p-2 rounded w-full"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                      />
                    ) : (
                      cat.name
                    )}
                  </td>

                  <td className="p-3 text-gray-500">{cat.slug}</td>

                  <td className="p-3 text-right space-x-3">
                    {editingId === cat._id ? (
                      <>
                        <button
                          onClick={() => saveEdit(cat._id)}
                          className="px-3 py-1 bg-green-600 text-white rounded"
                        >
                          Save
                        </button>

                        <button
                          onClick={() => cancelEdit()}
                          className="px-3 py-1 bg-gray-400 text-white rounded"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => startEdit(cat)}
                          className="px-3 py-1 bg-blue-600 text-white rounded"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => deleteCategory(cat._id)}
                          className="px-3 py-1 bg-red-600 text-white rounded"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminLayout>
  );
}
