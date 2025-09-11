import { Link } from "react-router-dom";

export default function Bai2() {
  return (
    <div>
      <h3>Bài 2</h3>
      <h4>Danh sách học sinh:</h4>
      <div style={{ display: "flex", gap: "10px" }}>
        <Link to="/student/Linh">Linh</Link>
        <Link to="/student/Ly">Ly</Link>
      </div>
    </div>
  );
}


