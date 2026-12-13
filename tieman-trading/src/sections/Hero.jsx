import ProductCard from '../components/ProductCard'
import './Hero.css'

function Hero({ featuredProduct, onSelectFeatured }) {
    function selectFeatured() {
        onSelectFeatured({})
    }
    return (
        <section className='hero' id='home'>
            <div className='hero-content'>
                <h1>Giving Old Timber a New Life</h1>

                <p>
                    Every barrel has a history. I take the character, timber and steel of wine barrels 
                    and turn them into something new. 
                </p>
                

                <a href="#collection" className='hero-button'>
                    Browse Our Range →
                </a>

                {featuredProduct && (
                    <div className='featured-pieces'>
                        <h2>Featured Piece</h2>

                        <div className='featured-cards'>
                            <a
                                href="#collection"
                                className='featured-card'
                                onClick={(event) => {
                                    event.preventDefault()
                                    selectFeatured()
                                }}
                            >
                                <img
                                    src={featuredProduct.featuredImage ?? featuredProduct.image[0]}
                                    alt={featuredProduct.name}
                                />
                                <h3>{featuredProduct.name}</h3>
                            </a>
                        </div>

                        <div className="featured-cards-responsive">
                            <ProductCard
                                product={featuredProduct}
                                onSelect={() => selectFeatured()}
                                isSelected={false}
                            />
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}

export default Hero