import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();


  const userDefault = { email: "admin@gmail.com", password: "123", role: "Admin" };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (email === userDefault.email && password === userDefault.password && role === userDefault.role) {
      localStorage.setItem("isAuthenticated", "true"); 
      navigate("/bai5/account");
    } else {
      setError("Sai thông tin đăng nhập!");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Đăng nhập</h2>

      <input type="email" placeholder="Nhập email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <br />

      <input type="password" placeholder="Nhập mật khẩu" value={password} onChange={(e) => setPassword(e.target.value)} />
      <br />

      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="">-- Chọn quyền --</option>
        <option value="Admin">Admin</option>
        <option value="User">User</option>
      </select>
      <br />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button type="submit">Đăng nhập</button>
    </form>
  );
}
