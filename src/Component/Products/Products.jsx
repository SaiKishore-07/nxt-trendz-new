
import AllProductsSection from '../AllProductsSection/AllProductsSection'
import Header from '../Header/Header'
import PrimeDealsSection from '../PrimeDealsSection/PrimeDealsSection'
import './Products.css'

const Products = () => {
    return (
        <>
            <Header />
            <div className='product-sections'>
                <PrimeDealsSection />
                <AllProductsSection />
            </div>
        </>
    )
}

export default Products
