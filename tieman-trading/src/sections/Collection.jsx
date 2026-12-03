import { useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import ProductDetails from '../components/ProductDetails.jsx'
import { products } from '../data/products.js'
import './Collection.css'

function Collection() {
    const [selectedProduct, setSelectedProduct] = useState(null);

    const selectedIndex = products.findIndex(
        (product) => product.id === selectedProduct?.id
    )

    const selectedColumn = selectedIndex % 3
    const isTopRow = selectedIndex < 3

    return (
        <section className='collection' id='collection'>
            <div className='collection-header'>
                <div className='collection-label'>
                    <span>Our Furniture</span>
                </div>

                <h2>Browse the Collection</h2>

                <p>
                    Custom pieces available upon request.
                </p>
            </div>

            <div className='collection-grid'>
                {products.slice(0, 3).map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onSelect={setSelectedProduct}
                        isSelected={selectedProduct?.id === product.id}
                    />
                ))}
            </div>

            {selectedProduct && (
                <ProductDetails
                    key={selectedProduct.id}
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                    selectedColumn={selectedColumn}
                    isTopRow={isTopRow}
                />
            )}

            <div className="collection-grid">
                {products.slice(3, 6).map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onSelect={setSelectedProduct}
                        isSelected={selectedProduct?.id == product.id}
                    />
                ))}
            </div>

            <div className="collection-mobile">
                {products.map((product) => (
                    <div className="collection-mobile-item" key={product.id}>
                        <ProductCard
                            product={product}
                            onSelect={setSelectedProduct}
                            isSelected={selectedProduct?.id === product.id}
                        />

                        {selectedProduct?.id === product.id && (
                            <ProductDetails
                                product={product}
                                onClose={() => setSelectedProduct(null)}
                                selectedColumn={1}
                                isTopRow={true}
                        />
                        )}
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Collection