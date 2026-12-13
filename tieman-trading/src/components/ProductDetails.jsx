import { useState, useEffect } from 'react'
import './ProductDetails.css'

function ProductDetails({ product, onClose, selectedColumn, isTopRow }) {
    const [imageIndex, setImageIndex] = useState(0)

    useEffect(() => {
        for (const url of product.image.slice(1)) {
            const image = new Image()
            image.src = url
        }
    }, [product.image])

    return (
        <div
            className={`product-details ${isTopRow ? 'arrow-up' : 'arrow-down'}`}
            style={{'--arrow-position': `${(selectedColumn + 0.5) * 100 / 3}%`}}
        >
            <div className="product-details-image">
                {product.image.length > 0 ? (
                    <img
                        loading='lazy'
                        src={product.image[imageIndex]}
                        alt={product.name}
                    />
                ) : (
                    <span>Image coming soon</span>    
                )}
                {product.image.length > 1 && (
                    <>
                        <button
                            className='carousel-prev'
                            aria-label='Previous image'
                            onClick={() => setImageIndex(
                                (imageIndex - 1 + product.image.length) % product.image.length
                            )}
                        >
                            ‹    
                        </button>

                        <button
                            className='carousel-next'
                            aria-label='Next image'
                            onClick={() => setImageIndex(
                                (imageIndex + 1) % product.image.length
                            )}
                        >
                            ›
                        </button>
                    </>
                )}
            </div>

            <div className="product-details-content">
                <button 
                    onClick={onClose}
                    aria-label='Close product details'    
                >
                    ×
                </button>

                <h2>{product.name}</h2>

                <p>{product.description}</p>

                {product.specifications && <p>{product.specifications}</p>}

                {product.price && <p>{product.price}</p>}

                <a href="#contact">Enquire</a>
            </div>
        </div>
    )
}

export default ProductDetails