import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../redux/hook"; // ✅ correct hooks path
import { logout, selectAuth } from "../redux/slices/authSlice";
import { fetchProducts, selectProducts } from "../redux/slices/productsSlice";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAppSelector(selectAuth);
  const { items, loading, error } = useAppSelector(selectProducts);

  useEffect(() => {
    if (!user) {
      // Redirect if user is null (extra safety)
      navigate("/login");
    }
  }, [user, navigate]);

  useEffect(() => {
    if (user) {
      dispatch(fetchProducts());
    }
  }, [dispatch, user]);

  const handleLogout = () => {
    // Clear Redux state
    dispatch(logout());
    // Clear localStorage if you persist user
    localStorage.removeItem("user");
    // Redirect to login
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Top bar */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <button
          onClick={handleLogout} // ✅ proper function
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Welcome user */}
      {user && (
        <div className="bg-white p-4 rounded shadow mb-6">
          <h2 className="text-xl font-semibold">
            Welcome back, {user.firstName} {user.lastName} 👋
          </h2>
          <p className="text-gray-600 mt-2">Username: {user.username}</p>
          <p className="text-gray-600">Email: {user.email}</p>
        </div>
      )}

      {/* Products section */}
      <h2 className="text-xl font-bold mb-4">Products</h2>
      {loading && <p>Loading products...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {items.map((product) => (
          <div key={product.id} className="bg-white p-4 rounded shadow">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="h-40 w-full object-cover rounded mb-2"
            />
            <h3 className="font-bold">{product.title}</h3>
            <p className="text-gray-600 text-sm line-clamp-2">{product.description}</p>
            <p className="text-blue-600 font-semibold mt-2">${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
