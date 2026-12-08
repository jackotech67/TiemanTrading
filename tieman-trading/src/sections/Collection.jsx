import ProductCard from '../components/ProductCard.jsx'
import ProductDetails from '../components/ProductDetails.jsx'
import { Fragment, useEffect, useState, useRef } from 'react'
import { fetchProducts } from '../data/sanity.js'
import './Collection.css'

function Collection({ featuredSelection }) {
    const [selectedProduct, setSelectedProduct] = useState(null);

    const [products, setProducts] = useState([])
    const [status, setStatus] = useState('loading')

    const collectionRef = useRef(null)

    useEffect(() => {
        let active = true

        fetchProducts()
            .then((items) => {
                if (!active) return
                setProducts(items)
                setStatus('ready')
            })
            .catch((error) => {
                if (!active) return
                console.error('Could not load products from Sanity', error)
                setStatus('error')
            })

        return () => {
            active = false
        }
    }, [])

    useEffect(() => {
        if (!featuredSelection || status !== 'ready') return

        const product = products.find(
            (item) => item.name === featuredSelection.name
        )

        if (product) setSelectedProduct({ ...product })
    }, [featuredSelection, products, status])

    useEffect(() => {
        if (!selectedProduct || !collectionRef.current) return

        const panels = collectionRef.current.querySelectorAll('.product-details')
        const visiblePanel = Array.from(panels).find(
            (panel) => panel.getClientRects().length > 0
        )

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        visiblePanel?.scrollIntoView({
            behavior: reduceMotion ? 'instant' : 'smooth',
            block: 'center',
        })
    }, [selectedProduct])

    const rows = Array.from(
        { length: Math.ceil(products.length / 3) },
        (_, index) => products.slice(index * 3, index * 3 + 3)
    )

    const selectedIndex = products.findIndex(
        (product) => product.id === selectedProduct?.id
    )

    const selectedColumn = selectedIndex % 3
    const isTopRow = selectedIndex < 3

    return (
        <section className='collection' id='collection' ref={collectionRef}>
            <div className="collection-header">
                <div className="collection-label">
                    <span>Our Furniture</span>
                </div>
                <h2>Browse the Collection</h2>
                <p>Custom pieces available upon request.</p>
            </div>
            {status === 'loading' && <p role="status">Loading the collection…</p>}
            {status === 'error' && <p role="alert">Couldn’t load the collection.</p>}
            {status === 'ready' && products.length === 0 && <p>No products yet.</p>}

            {rows.map((row, rowIndex) => (
                <Fragment key={row[0].id}>
                    <div className="collection-grid">
                        {row.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onSelect={setSelectedProduct}
                                isSelected={selectedProduct?.id === product.id}
                            />
                        ))}
                    </div>

                    {selectedProduct && rowIndex === Math.max(0, Math.floor(selectedIndex / 3) - 1) && (
                        <ProductDetails
                            key={selectedProduct.id}
                            product={selectedProduct}
                            onClose={() => setSelectedProduct(null)}
                            selectedColumn={selectedColumn}
                            isTopRow={isTopRow}
                        />
                    )}
                </Fragment>
            ))}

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