import { useNavigate } from "react-router-dom";

export default function Account() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/bai5/login");
  };

  return (
    <div>
      <h1>Trang Account</h1>
      <button onClick={handleLogout}>Đăng xuất</button>
    </div>
  );
}
