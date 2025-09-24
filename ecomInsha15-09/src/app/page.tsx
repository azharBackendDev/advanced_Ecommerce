import { Suspense } from 'react';
import HeroBottom from '@/components/Hero/Hero';
import CategoryList from '@/components/Hero/CategoryList';
import ProductShowcase from '@/components/ProductShowcase/ProductShowcase';
import VeneusStore from '@/components/veneusStore/VeneusStore';
import EcommerceMarketplace from '@/components/marketPlace/MarketPlace';
import WatchGallery from '@/components/SlideStore/SlideStore';
import BrandDirectory from '@/components/BrandDirectory/BrandDirectory';
import Footer from '@/components/Footer/Footer';
import Products from '@/components/productShow/ProductShow';

export default function Home() {
  return (
    <div>
      <CategoryList />
      <HeroBottom />
      <ProductShowcase />
      <VeneusStore />
      <WatchGallery />
      <EcommerceMarketplace />
      <BrandDirectory />
      <Products />
    </div>
  );
}