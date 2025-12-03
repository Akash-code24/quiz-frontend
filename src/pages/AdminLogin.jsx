import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    if (user === "admin" && pass === "123") {
      localStorage.setItem("isAdmin", "true");
      navigate("/dashboard");
    } else {
      alert("Wrong credentials");
    }
  }

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-2">Admin Login</h1>

      <form className="space-y-2" onSubmit={handleLogin}>
        <input className="border p-2 w-full" placeholder="username" onChange={e => setUser(e.target.value)} />
        <input className="border p-2 w-full" placeholder="password" type="password" onChange={e => setPass(e.target.value)} />

        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Login
        </button>
      </form>
    </div>
  );
}
