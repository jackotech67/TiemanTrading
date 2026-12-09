import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import towelRack from '../assets/hero/featured-towel-rack-nobackground.webp'
import './Hero.css'

function Hero({ onSelectFeatured }) {
    function selectFeatured(name) {
        onSelectFeatured({ name })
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

                <div className='featured-pieces'>
                    <h2>Featured Piece</h2>
                
                    <div className='featured-cards'>
                        <a 
                            href="#collection" 
                            className='featured-card'
                            onClick={(event) => {
                                event.preventDefault()
                                selectFeatured('Towel Rack')
                            }}
                        >
                            <img src={towelRack} alt="Towel Rack" />
                            <h3>Towel Rack</h3>
                        </a>

                        
                    </div>

                    <div className="featured-cards-responsive">
                        {products
                            .filter(product => 
                                ['Towel Rack'].includes(product.name)
                            )
                            .map(product => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    onSelect={() =>
                                        selectFeatured(product.name)
                                    }
                                    isSelected={false}
                                />
                            ))
                        }
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero