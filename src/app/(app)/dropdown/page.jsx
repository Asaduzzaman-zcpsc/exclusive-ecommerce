import BestSellingSection from '@/components/BestSellingSection'
import CategorySection from '@/components/CategorySection'
import FeaturedSection from '@/components/FeaturedSection'
import FlashSalesSection from '@/components/FlashSalesSection'
import HeroSection from '@/components/HeroSection'
import MusicExperienceSection from '@/components/MusicExperienceSection'
import OurProductSection from '@/components/OurProductSection'
import ServiceSection from '@/components/ServiceSection'
import React from 'react'

const CategoryDropdownPage = () => {
  return (
    <>
        <HeroSection/>
        <FlashSalesSection/>
        <CategorySection/>
        <BestSellingSection/>
        <MusicExperienceSection/>
        <OurProductSection/>
        <FeaturedSection/>
        <ServiceSection/>
        </>
  )
}

export default CategoryDropdownPage