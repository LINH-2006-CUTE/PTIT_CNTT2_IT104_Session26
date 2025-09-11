import { useState } from "react";
function Students() {
  const [student, setStudent] = useState("");
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
  };
  return (
    <div>
      <h3>Bài 3:</h3>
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

export default Students
