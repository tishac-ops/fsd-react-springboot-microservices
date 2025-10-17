import axios from "axios";
import React, { useEffect, useState } from "react";
import Product from "./Product";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const fetchProducts = () => {
    axios
      .get("https://api.escuelajs.co/api/v1/products")
      .then((response) => setProducts(response.data))
      .catch((error) => console.error("Error fetching data", error));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="container">
        <h2 className="text-center">Products</h2>
      <div class="row gy-4 gx-3">
        {
           products.map(product=>(
            <Product key={product.id} data={product} />
           )
           ) 
        }
      </div>
    </div>
  );
};

export default ProductList;
