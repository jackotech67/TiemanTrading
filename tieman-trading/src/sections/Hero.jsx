import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import towelRack from '../assets/hero/featured-towel-rack-nobackground.webp'
import smallTable from '../assets/hero/featured-small-table-nobackground.webp'
import './Hero.css'

function Hero() {
    return (
        <section className='hero' id='home'>
            <div className='hero-content'>
                <h1>Handcrafted with Character</h1>

                <p>
                    Unique, durable furniture pieces made from 
                    wine barrels, bringinging rustic charm and 
                    timeless style to your home.
                </p>

                <a href="#collection" className='hero-button'>
                    Browse Our Range →
                </a>

                <div className='featured-pieces'>
                    <h2>Featured Pieces</h2>
                
                    <div className='featured-cards'>
                        <a href="#collection" className='featured-card'>
                            <img src={towelRack} alt="Towel Rack" />
                            <h3>Towel Rack</h3>
                        </a>

                        <a href="#collection" className='featured-card'>
                            <img src={smallTable} alt="Small Table" />
                            <h3>Small Table</h3>
                        </a>
                    </div>

                    <div className="featured-cards-responsive">
                        {products
                            .filter(product => 
                                ['Towel Rack', 'Small Table'].includes(product.name)
                            )
                            .map(product => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    onSelect={() => {
                                        window.location.hash = 'collection'
                                    }}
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