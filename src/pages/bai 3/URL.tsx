import { useParams } from "react-router-dom";

function URl() {
  const { name } = useParams<{ name: string }>();
  return (
    <div>
      <h3>Bài 3: Chi tiết học sinh</h3>
      <p>Tên học sinh: {name}</p>
    </div>
  );
}

export default URl;
