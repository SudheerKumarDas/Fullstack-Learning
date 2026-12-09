import React from 'react';
import { Suspense } from 'react';


// async function getProduct({params}:{params:Promise<{id:string}>}) {
//     const { id } = await params;
//     if(!id) throw new Error("Id not given");
//     return id;
// }

const ProductDetail = async({params}:{params:Promise<{id:string}>}) => {
    const { id } = await params;
    return (
        <div>
            <h1>product detail</h1>
            <p>productId : {id} </p>
        </div>
    )
}

const ProductDetailPage = async ({params}:{params:Promise<{id:string}>}) => {
    
  return (
    <div>
        <Suspense fallback={<p>loading product</p>}>
            <ProductDetail params={params}/>
        </Suspense>
    </div>
  )
}

export default ProductDetailPage