import React from "react";

const ProductDetails = ({ params }: { params: { id: string } }) => {
  return (
    <div>
      <h1> Product Detail Page</h1>
      <h2> Product id is {params.id} </h2>
    </div>
  );
};

export default ProductDetails;
