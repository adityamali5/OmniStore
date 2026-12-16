import './App.css'
import Header from './components/Header'
import ProductGrid from './components/ProductGrid'
import Footer from './components/Footer'
import products from './data/products'

function App() {
  return (
    <>
      <Header />

      <main className="container">
        <h2 className="section-title">
          Our Collection
        </h2>

        <p className="section-description">
          Discover everyday essentials curated for you.
        </p>

        <ProductGrid products={products} />
      </main>

      <Footer />
    </>
  )
}

export default App