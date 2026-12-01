import './ProductCard.css'

function ProductCard({ product, onSelect, isSelected }) {
    return (
        <button
            type='button'
            className={`product-card ${isSelected ? 'selected' : ''}`}
            onClick={() => onSelect(product)}
        >
            <div className="product-image">
                {product.image.length > 0 ? (
                    <img
                        loading='lazy' 
                        src={product.image[0]} 
                        alt={product.name} 
                    />
                ) : (
                    <span>Image coming soon</span>
                )}
            </div>

            <h3>{product.name}</h3>
        </button>
    )
}

export default ProductCard