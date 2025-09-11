import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Students() {
  const [student, setStudent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    navigate(`/student?studentName=${student}`);
  };

  return (
    <div>
      <h3>Bài 3: Tìm kiếm học sinh</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nhập từ khóa tìm kiếm.."
          value={student}
          onChange={(e) => setStudent(e.target.value)}
        />
        <button type="submit">Tìm kiếm</button>
      </form>
    </div>
  );
}

export default Students;
