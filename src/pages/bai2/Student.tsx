import { useParams } from "react-router-dom";

function Student() {
  const { nameStudent } = useParams<{ nameStudent: string }>();
  console.log(nameStudent);
  
  return (
    <>
      <h3>Bài 2</h3>
      <h3>Danh sách học sinh:</h3>
      <p>Tên học sinh: {nameStudent}</p>
    </>
  );
}

export default Student;
