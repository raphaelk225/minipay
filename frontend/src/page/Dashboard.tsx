import { useAuth } from "../auth/AuthContext";

function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">
        Dashboard
      </h1>

      <p className="mb-4">
        Connecté en tant que : <strong>{user?.userId}</strong>
      </p>

      <button
        onClick={logout}
        className="bg-red-600 text-white px-4 py-2 rounded"
      >
        Déconnexion
      </button>
    </div>
  );
}

export default Dashboard;
