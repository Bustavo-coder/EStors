import React from "react";
import { useGetAllProductsQuery } from "../apis/productApis";
import styles from "./Product.module.css";

const Product = () => {
  const data = useGetAllProductsQuery();
  console.log(data);
  return (
    <div className={styles.productContainer}>
      {data?.data?.map((products) => (
        <div key={products.id}>
          <img src={products.image} alt="" srcset="" />
          <h1>{products.title}</h1>
          <h1>{products.category}</h1>
          {/* <h3>{products.description}</h3> */}
          <h2>{products.price}</h2>
          <button className={styles.hoverGrow}>Add To Cart</button>
        </div>
      ))}
    </div>
  );
};

export default Product;
