import ProductList from "./components/ProductList"

const Homepage = () => {
  return (
    <div className=''>
      <div className="relative aspect-[3/1] mb-12">
        <img src="/featured.png" alt="Featured Product" />
      </div>
      <ProductList/>
    </div>
    
  )
}

export default Homepage