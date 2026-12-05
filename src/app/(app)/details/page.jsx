import React from 'react'
import ProductDtailsPage from '../products/[id]/page'
import RelatedItemSection from '@/components/RelatedItemSection'
import ProductDetailsSection from '@/components/ProductDetailsSection'

const ProductDetailsPage = () => {
  return (
    <div>
        <ProductDetailsSection/>
        <RelatedItemSection/>
    </div>
  )
}

export default ProductDetailsPage