import { useSearchParams } from "react-router-dom";

function Student() {
  const [searchParams] = useSearchParams();
  const studentName = searchParams.get("studentName");

  return (
    <div>
      <h3>Bài 3: Kết quả tìm kiếm</h3>
      <p>Tên học sinh: {studentName}</p>
    </div>
  );
}

export default Student;
