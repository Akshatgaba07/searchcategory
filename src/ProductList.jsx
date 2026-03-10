import React from "react";

function ProductList({ products }) {

    if (products.length === 0) {
        return <p className="no-products">No products found</p>;
    }

    return (
        <ul className="product-list">
            {products.map((product) => (
                <li key={product.id} className="product-item">
                    <div className="product-name">{product.name}</div>
                    <div className="product-category">{product.category}</div>
                    <div className="product-price">₹{product.price}</div>
                </li>
            ))}
        </ul>
    );
}

export default ProductList;