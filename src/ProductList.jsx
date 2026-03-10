import React from "react";

function ProductList({ products }) {

    if (products.length === 0) {
        return <p>No products found</p>;
    }

    return (
        <ul style={{ marginTop: "20px" }}>
            {products.map((product) => (
                <li key={product.id} style={{ marginBottom: "10px" }}>
                    {product.name} - {product.category} - ₹{product.price}
                </li>
            ))}
        </ul>
    );
}

export default ProductList;