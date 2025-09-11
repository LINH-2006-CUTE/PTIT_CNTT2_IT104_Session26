import { useParams } from "react-router-dom"

function ProductDetail() {
    const{id} = useParams<{id: string}>();
    console.log(id);
    
  return (
       <>
         <h3>Chi tiết sản phẩm:</h3>
        <p>ID sản phẩm: {id}</p>
       </>
  )
}

export default ProductDetail