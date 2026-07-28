import { useContext, useEffect } from "react";
import { useState } from "react";
import { MainContext } from "../context/MainProvaider";



function HomePages() {
  const [product, setproduct] = useState([]);
  
  const {addBasket}=useContext(MainContext)

  async function getProduct() {
    const res = await fetch("https://fakestoreapi.com/products");
    const data = res.json();
    setproduct(data);
  }
  useEffect(() => {
    getProduct();
  }, []);
  return (
   <>
   {product.map((x)=>(
    <div key={x.id}>
       <img src={x.image} alt=""  width={"100%"}/>
       <h3>{x.description}</h3>
       <h5>{x.price}</h5>
       <button onClick={()=>addBasket(x)}>Add</button>
    </div>
   ))}
   </>
  );
}

export default HomePages;
