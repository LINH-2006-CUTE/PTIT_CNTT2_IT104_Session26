// StudentResult.tsx
import { useSearchParams } from "react-router-dom";

function StudentResult() {
  const [searchParams] = useSearchParams();
  const name = searchParams.get("studentName");

  return (
    <div>
      <h3>Kết quả tìm kiếm</h3>
      <p>Tên học sinh: {name}</p>
    </div>
  );
}

export default StudentResult;
