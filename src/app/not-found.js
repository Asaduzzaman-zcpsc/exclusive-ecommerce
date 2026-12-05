import NotFoundSection from '@/components/NotFoundSection'
import "./globals.css";
import React from 'react'
import TopHeader from '@/components/TopHeader';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const NotFoundPage = () => {
  return (
    <div>
      <TopHeader/>
      <Header/>
      <NotFoundSection/>
      <Footer/>
    </div>
  )
}

export default NotFoundPage