import React, { useEffect } from 'react'
import { getProducts } from '../features/ProductSlice'
import { useDispatch , useSelector} from 'react-redux'
import { Card } from '../components/Card';
const Home = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.products)

  useEffect(() => {
    dispatch(getProducts())
  },[])
  return (
    <div>
      
      <div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2'>
        {
        products.map((x) => {
          return <Card key = {x.id} x={x} />
        })
      }
      </div>
    </div>
  )
}

export default Home