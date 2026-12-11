export default async function ProductsPage() {
  const response = await fetch(
    "https://dummyjson.com/products"
  );

  const data = await response.json();

  return (
    <div>
      <h1>Products</h1>

      {data.products.map((product: any) => (
        <p key={product.id}>
          {product.title}
        </p>
      ))}
    </div>
  );
}