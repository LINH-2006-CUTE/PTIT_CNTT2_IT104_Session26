import { Link} from "react-router-dom";
export default function Index() {
  return (
    <>
    <h2>Bài 1</h2>
    <div style={{display: "flex", gap: "20px"}}>
         <Link to= "/product/1">Sản phẩm 1</Link>
         <Link to="/product/2">Sản phẩm 2</Link>
    </div>
   
    </>
  )
}
